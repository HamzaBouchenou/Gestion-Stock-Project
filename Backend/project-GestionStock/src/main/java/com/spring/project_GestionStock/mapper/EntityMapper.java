package com.spring.project_GestionStock.mapper;

import com.spring.project_GestionStock.dto.*;
import com.spring.project_GestionStock.model.*;
import org.springframework.stereotype.Component;

@Component
public class EntityMapper {

    public ProductDTO toDTO(Product p) {
        if (p == null)
            return null;
        return new ProductDTO(p.getId(), p.getName(), p.getSku(), p.getDescription(),
                p.getPrice(), p.getStockQuantity(), p.getImageUrl(), toDTO(p.getCategory()));
    }

    // MISE À JOUR : Suppression du 4ème argument 'null'
    public CategoryDTO toDTO(Category c) {
        if (c == null)
            return null;
        return new CategoryDTO(c.getId(), c.getName(), c.getDescription()); // <-- SEULEMENT 3 ARGUMENTS
    }

    public ClientDTO toDTO(Client c) {
        if (c == null)
            return null;
        return new ClientDTO(c.getId(), c.getName(), c.getContact(), c.getEmail(), c.getIsActive(), null);
    }

    public SupplierDTO toDTO(Supplier s) {
        if (s == null)
            return null;
        return new SupplierDTO(s.getId(), s.getName(), s.getContactInfo(), s.getAdress(), s.getIsActive());
    }

    public UserDTO toDTO(User u) {
        if (u == null)
            return null;
        return new UserDTO(u.getId(), u.getUsername(), u.getEmail(), u.getRole(), u.getStatus(), u.getCreatedAt(),
                null);
    }
}