package com.spring.project_GestionStock.dto.auth;

import lombok.Data;

@Data
public class ForgotPasswordRequest {
    private String email;
    private String newPassword;
}


