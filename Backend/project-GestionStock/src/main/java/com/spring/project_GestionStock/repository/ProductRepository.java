package com.spring.project_GestionStock.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.spring.project_GestionStock.model.Product;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Recherche par nom (keyword)
    List<Product> findByNameContainingIgnoreCase(String keyword);

    // Recherche par catégorie (si ta relation est ManyToOne)
    List<Product> findByCategoryNameContainingIgnoreCase(String keyword);

    // 📌 3 - Low Stock Items (Articles à stock faible)
    // Utilisation des conventions de nommage Spring Data : trouve tous les produits où stockQuantity est inférieur ou égal à la limite.
    List<Product> findByStockQuantityLessThanEqual(Integer threshold);

    // 📌 6 - Stock by Category (Stock par Catégorie)
    // Retourne une liste de tableaux [nom_catégorie, somme_stock]
    @Query("SELECT p.category.name, SUM(p.stockQuantity) FROM Product p GROUP BY p.category.name")
    List<Object[]> findStockByCategory();
}