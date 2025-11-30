package com.spring.project_GestionStock.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.spring.project_GestionStock.enums.TransactionStatus;
import com.spring.project_GestionStock.enums.TransactionType;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor

public class TransactionDTO {

    private Long id;

    private Integer totalProducts;
    private BigDecimal totalPrice;

    private TransactionType type;

    private TransactionStatus status;

    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updateAt;

    private ProductDTO product;

    private UserDTO user;

    private SupplierDTO supplier;

    private ClientDTO client;
}
