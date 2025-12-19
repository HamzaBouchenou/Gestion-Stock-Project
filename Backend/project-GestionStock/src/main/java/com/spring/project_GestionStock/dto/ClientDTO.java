package com.spring.project_GestionStock.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ClientDTO {

    private Long id;

    private String name;

    private String contact;

    private String email;

    private Boolean isActive;

    private List<TransactionDTO> transactions;
}
