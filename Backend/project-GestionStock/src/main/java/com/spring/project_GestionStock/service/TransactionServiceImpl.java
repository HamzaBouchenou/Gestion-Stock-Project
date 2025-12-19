package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.TransactionDTO;
import com.spring.project_GestionStock.enums.TransactionStatus;
import com.spring.project_GestionStock.enums.TransactionType;
import com.spring.project_GestionStock.mapper.EntityMapper; // NOUVEAU: Import du mapper
import com.spring.project_GestionStock.model.*;
import com.spring.project_GestionStock.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@Transactional
@RequiredArgsConstructor
public class TransactionServiceImpl implements TransactionService {

    private final TransactionRepository transactionRepository;
    private final ProductService productService;
    private final ClientService clientService;
    private final SupplierService supplierService;
    private final UserService userService;
    private final EntityMapper entityMapper;

    // --------------------------------------------------------------------------------------
    // --- METHODES DE BASE (CRUD & FILTRES) - -------------------
    // --------------------------------------------------------------------------------------

    // [1] createTransaction (Pour le CRUD générique, pas pour achat/vente via les
    // controllers dédiés)
    @Override
    public TransactionDTO createTransaction(Transaction transaction) {
        // Logique pour s'assurer que les relations sont correctes avant la sauvegarde
        if (transaction.getProduct() == null) {
            throw new RuntimeException("Une transaction doit être liée à un produit.");
        }
        return toTransactionDTO(transactionRepository.save(transaction));
    }

    // [2] updateTransaction
    @Override
    public TransactionDTO updateTransaction(Long id, Transaction transaction) {
        Transaction existing = getTransactionEntityById(id)
                .orElseThrow(() -> new RuntimeException("Transaction non trouvée."));

        // Check if this is a SALE being approved (status changing from PENDING to
        // COMPLETED)
        boolean isSaleBeingApproved = existing.getType() == TransactionType.SALE
                && existing.getStatus() == TransactionStatus.PENDING
                && transaction.getStatus() == TransactionStatus.COMPLETED;

        // Check if this is a PURCHASE being approved (status changing from PENDING to
        // COMPLETED)
        boolean isPurchaseBeingApproved = existing.getType() == TransactionType.PURCHASE
                && existing.getStatus() == TransactionStatus.PENDING
                && transaction.getStatus() == TransactionStatus.COMPLETED;

        // If sale is being approved, decrease stock
        if (isSaleBeingApproved && existing.getProduct() != null) {
            productService.decreaseStock(existing.getProduct().getId(), existing.getTotalProducts());
        }

        // If purchase is being approved, increase stock
        if (isPurchaseBeingApproved && existing.getProduct() != null) {
            productService.increaseStock(existing.getProduct().getId(), existing.getTotalProducts());
        }

        // Mise à jour des champs (à adapter selon les champs que vous autorisez à
        // modifier)
        existing.setTotalProducts(transaction.getTotalProducts());
        existing.setTotalPrice(transaction.getTotalPrice());
        existing.setType(transaction.getType());
        existing.setStatus(transaction.getStatus());
        existing.setDescription(transaction.getDescription());
        existing.setUpdateAt(LocalDateTime.now());

        return toTransactionDTO(transactionRepository.save(existing));
    }

    // [3] deleteTransaction
    @Override
    public void deleteTransaction(Long id) {
        transactionRepository.deleteById(id);
    }

    // [4] getTransactionById
    @Override
    public TransactionDTO getTransactionById(Long id) {
        return toTransactionDTO(getTransactionEntityById(id)
                .orElseThrow(() -> new RuntimeException("Transaction non trouvée.")));
    }

    // [5] getAllTransactions
    @Override
    public List<TransactionDTO> getAllTransactions() {
        return transactionRepository.findAll().stream()
                .map(this::toTransactionDTO)
                .collect(Collectors.toList());
    }

    // [6] getTransactionsByClientId
    @Override
    public List<TransactionDTO> getTransactionsByClientId(Long clientId) {
        return transactionRepository.findAll().stream()
                .filter(t -> t.getClient() != null && t.getClient().getId().equals(clientId))
                .map(this::toTransactionDTO)
                .collect(Collectors.toList());
    }

    // [7] getTransactionsBySupplierId
    @Override
    public List<TransactionDTO> getTransactionsBySupplierId(Long supplierId) {
        return transactionRepository.findAll().stream()
                .filter(t -> t.getSupplier() != null && t.getSupplier().getId().equals(supplierId))
                .map(this::toTransactionDTO)
                .collect(Collectors.toList());
    }

    // [8] getTransactionsByUserId
    @Override
    public List<TransactionDTO> getTransactionsByUserId(Long userId) {
        return transactionRepository.findAll().stream()
                .filter(t -> t.getUser() != null && t.getUser().getId().equals(userId))
                .map(this::toTransactionDTO)
                .collect(Collectors.toList());
    }

    // [9] getTransactionEntityById (interne)
    @Override
    public Optional<Transaction> getTransactionEntityById(Long id) {
        return transactionRepository.findById(id);
    }

    // --------------------------------------------------------------------------------------
    // --- METHODES OPERATIONNELLES (ACHAT, VENTE)
    // ----------------------------------
    // --------------------------------------------------------------------------------------

    // [10] createPurchase (Achat) - Created with PENDING status by default
    @Override
    public TransactionDTO createPurchase(Long productId, Long supplierId, Integer quantity, double unitPrice,
            Long userId, String description) {
        // 1. Récupération des Entités
        Product product = productService.getProductByIdEntity(productId);
        Supplier supplier = supplierService.getSupplierEntityById(supplierId)
                .orElseThrow(() -> new RuntimeException("Fournisseur introuvable."));

        // Validate supplier is active
        if (supplier.getIsActive() == null || !supplier.getIsActive()) {
            throw new RuntimeException("Cannot create purchase with inactive supplier: " + supplier.getName());
        }

        User user = userService.getUserById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé."));

        // 2. Note: Stock will be increased when the purchase is APPROVED, not at
        // creation
        // This allows for approval workflow

        // 3. Création de l'Entité Transaction with PENDING status
        BigDecimal total = BigDecimal.valueOf(unitPrice).multiply(BigDecimal.valueOf(quantity));

        Transaction transaction = Transaction.builder()
                .product(product)
                .supplier(supplier)
                .user(user)
                .totalProducts(quantity)
                .totalPrice(total)
                .type(TransactionType.PURCHASE)
                .status(TransactionStatus.PENDING) // Default to PENDING for approval workflow
                .description(description)
                .updateAt(LocalDateTime.now())
                .build();

        // 4. Sauvegarde
        return toTransactionDTO(transactionRepository.save(transaction));
    }

    // [11] createSale (Vente) - Created with PENDING status by default
    @Override
    public TransactionDTO createSale(Long productId, Long clientId, Integer quantity, double unitPrice, Long userId,
            String description) {
        // 1. Récupération des Entités
        Product product = productService.getProductByIdEntity(productId);
        Client client = clientService.getClientEntityById(clientId)
                .orElseThrow(() -> new RuntimeException("Client introuvable."));

        // Validate client is active
        if (client.getIsActive() == null || !client.getIsActive()) {
            throw new RuntimeException("Cannot create sale with inactive client: " + client.getName());
        }

        User user = userService.getUserById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé."));

        // 2. Note: Stock will be decreased when the sale is APPROVED, not at creation
        // This allows for approval workflow

        // 3. Création de l'Entité Transaction with PENDING status
        BigDecimal total = BigDecimal.valueOf(unitPrice).multiply(BigDecimal.valueOf(quantity));

        Transaction transaction = Transaction.builder()
                .product(product)
                .client(client)
                .user(user)
                .totalProducts(quantity)
                .totalPrice(total)
                .type(TransactionType.SALE)
                .status(TransactionStatus.PENDING) // Default to PENDING for approval workflow
                .description(description)
                .updateAt(LocalDateTime.now())
                .build();

        // 4. Sauvegarde
        return toTransactionDTO(transactionRepository.save(transaction));
    }

    // [12] createReturnToSupplier (Retour Fournisseur - Logique similaire à la
    // vente pour le stock)
    @Override
    public TransactionDTO createReturnToSupplier(Long productId, Long supplierId, Integer quantity, double unitPrice,
            Long userId, String description) {
        // 1. Récupération des Entités
        Product product = productService.getProductByIdEntity(productId);
        Supplier supplier = supplierService.getSupplierEntityById(supplierId)
                .orElseThrow(() -> new RuntimeException("Fournisseur introuvable."));

        // Validate supplier is active
        if (supplier.getIsActive() == null || !supplier.getIsActive()) {
            throw new RuntimeException("Cannot create return with inactive supplier: " + supplier.getName());
        }

        User user = userService.getUserById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé."));

        // 2. Décrémentation du Stock (le produit quitte l'entrepôt)
        productService.decreaseStock(productId, quantity);

        // 3. Création de l'Entité Transaction
        BigDecimal total = BigDecimal.valueOf(unitPrice).multiply(BigDecimal.valueOf(quantity));

        Transaction transaction = Transaction.builder()
                .product(product)
                .supplier(supplier)
                .user(user)
                .totalProducts(quantity)
                .totalPrice(total)
                .type(TransactionType.RETURN_TO_SUPPLIER) // Nouveau type
                .status(TransactionStatus.COMPLETED)
                .description(description)
                .updateAt(LocalDateTime.now())
                .build();

        // 4. Sauvegarde
        return toTransactionDTO(transactionRepository.save(transaction));
    }

    // --- MAPPER PRIVÉ
    // --------------------------------------------------------------------------------------

    // Méthode de conversion interne utilisée par toutes les autres
    private TransactionDTO toTransactionDTO(Transaction t) {
        if (t == null)
            return null;

        TransactionDTO dto = new TransactionDTO();
        dto.setId(t.getId());
        dto.setTotalProducts(t.getTotalProducts());
        dto.setTotalPrice(t.getTotalPrice());
        dto.setType(t.getType());
        dto.setStatus(t.getStatus());
        dto.setDescription(t.getDescription());
        dto.setCreatedAt(t.getCreatedAt());
        dto.setUpdateAt(t.getUpdateAt());

        dto.setProduct(entityMapper.toDTO(t.getProduct()));
        dto.setClient(entityMapper.toDTO(t.getClient()));
        dto.setSupplier(entityMapper.toDTO(t.getSupplier()));
        dto.setUser(entityMapper.toDTO(t.getUser()));

        return dto;
    }
}