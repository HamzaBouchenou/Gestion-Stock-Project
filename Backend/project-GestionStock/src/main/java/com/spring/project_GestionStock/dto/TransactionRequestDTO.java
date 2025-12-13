package com.spring.project_GestionStock.dto;

import lombok.Data; 

@Data 
public class TransactionRequestDTO {
    
    // Ces champs correspondent aux clés du JSON envoyé par Postman
    private Long productId;
    private Long relatedEntityId; 
    private Integer quantity;
    private Double unitPrice;
    private Long userId;
    private String description;
}