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
@RequestMapping("/sales")
@CrossOrigin("*")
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
        // Get current logged-in user ID from security context
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        Long currentUserId = userDetails.getId();
        
        return transactionService.createSale(
            requestDTO.getProductId(),
            requestDTO.getRelatedEntityId(), // clientId
            requestDTO.getQuantity(),
            requestDTO.getUnitPrice(),
            currentUserId, // Use current logged-in user
            requestDTO.getDescription()
        );
    }
}