package com.spring.project_GestionStock.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.spring.project_GestionStock.model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Recherche par nom (keyword)
    List<Product> findByNameContainingIgnoreCase(String keyword);

    // Recherche par catégorie (si ta relation est ManyToOne)
    List<Product> findByCategoryNameContainingIgnoreCase(String keyword);
}
