package com.spring.project_GestionStock.controller;

import com.spring.project_GestionStock.dto.TransactionDTO;
import com.spring.project_GestionStock.dto.TransactionRequestDTO;
import com.spring.project_GestionStock.enums.TransactionType;
import com.spring.project_GestionStock.security.CustomUserDetails;
import com.spring.project_GestionStock.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/purchases")
@CrossOrigin("*")
@RequiredArgsConstructor
public class PurchaseController {

    private final TransactionService transactionService;

    // Affiche toutes les transactions de type PURCHASE (achat)
    @GetMapping
    public List<TransactionDTO> getAllPurchases() {
        return transactionService.getAllTransactions().stream()
                .filter(t -> t.getType() == TransactionType.PURCHASE)
                .collect(Collectors.toList());
    }

    // Crée une nouvelle transaction d'achat à partir du corps JSON (TransactionRequestDTO)
    @PostMapping("/create")
    public TransactionDTO createPurchase(@RequestBody TransactionRequestDTO requestDTO) {
        // Get current logged-in user ID from security context
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        Long currentUserId = userDetails.getId();
        
        return transactionService.createPurchase(
            requestDTO.getProductId(),
            requestDTO.getRelatedEntityId(), // supplierId
            requestDTO.getQuantity(),
            requestDTO.getUnitPrice(),
            currentUserId, // Use current logged-in user
            requestDTO.getDescription()
        );
    }
}