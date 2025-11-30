package com.spring.project_GestionStock.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.spring.project_GestionStock.model.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}
