package com.spring.project_GestionStock.service;

import java.util.List;
import java.util.Optional;

import com.spring.project_GestionStock.model.Category;

public interface CategoryService {
    Category createCategory(Category category);
    Category updateCategory(Long id, Category category);
    void deleteCategory(Long id);
    Optional<Category> getCategoryById(Long id);
    List<Category> getAllCategories();
}