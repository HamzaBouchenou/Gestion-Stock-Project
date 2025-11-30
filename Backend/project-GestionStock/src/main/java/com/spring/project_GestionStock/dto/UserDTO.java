package com.spring.project_GestionStock.dto;

import java.util.List;

import com.spring.project_GestionStock.enums.UserRole;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDTO {

    private Long id;

    private String username;

    private String email;
    private String password;

    private UserRole role;
    private List <TransactionDTO> transactions;
}
