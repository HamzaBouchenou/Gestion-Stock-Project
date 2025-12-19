package com.spring.project_GestionStock.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SupplierDTO {

    private Long id;

    private String name;
    private String contactInfo;
    private String adress;
    private Boolean isActive;
}
