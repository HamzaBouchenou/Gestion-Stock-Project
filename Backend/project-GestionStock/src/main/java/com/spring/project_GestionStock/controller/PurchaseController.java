package com.spring.project_GestionStock.controller;

import com.spring.project_GestionStock.dto.TransactionDTO;
import com.spring.project_GestionStock.dto.TransactionRequestDTO; // LIGNE QUI NÉCESSITE TransactionRequestDTO
import com.spring.project_GestionStock.enums.TransactionType;
import com.spring.project_GestionStock.service.TransactionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/purchases")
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
        return transactionService.createPurchase(
            requestDTO.getProductId(),
            requestDTO.getRelatedEntityId(), // supplierId
            requestDTO.getQuantity(),
            requestDTO.getUnitPrice(),
            requestDTO.getUserId(),
            requestDTO.getDescription()
        );
    }
}