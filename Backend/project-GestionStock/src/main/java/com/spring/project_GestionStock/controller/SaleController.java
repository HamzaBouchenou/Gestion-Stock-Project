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
@RequestMapping("/sales")
@RequiredArgsConstructor
public class SaleController {

    private final TransactionService transactionService;

    // Affiche toutes les transactions de type SALE (vente)
    @GetMapping
    public List<TransactionDTO> getAllSales() {
        return transactionService.getAllTransactions().stream()
                .filter(t -> t.getType() == TransactionType.SALE)
                .collect(Collectors.toList());
    }

    // Crée une nouvelle transaction de vente à partir du corps JSON (TransactionRequestDTO)
    @PostMapping("/create")
    public TransactionDTO createSale(@RequestBody TransactionRequestDTO requestDTO) { 
        return transactionService.createSale(
            requestDTO.getProductId(),
            requestDTO.getRelatedEntityId(), // clientId
            requestDTO.getQuantity(),
            requestDTO.getUnitPrice(),
            requestDTO.getUserId(),
            requestDTO.getDescription()
        );
    }
}