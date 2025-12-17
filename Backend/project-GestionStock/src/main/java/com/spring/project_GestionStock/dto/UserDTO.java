package com.spring.project_GestionStock.dto;

import java.time.LocalDateTime;
import java.util.List;

import com.spring.project_GestionStock.enums.UserRole;

import com.spring.project_GestionStock.enums.UserStatus;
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

    private UserRole role;
    private UserStatus status;
    private LocalDateTime createdAt;
    private List <TransactionDTO> transactions;
}
