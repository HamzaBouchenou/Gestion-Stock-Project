package com.spring.project_GestionStock.dto.auth;

import lombok.Data;

@Data
public class UpdateProfileRequest {
    private String username;
    private String newPassword;
}


