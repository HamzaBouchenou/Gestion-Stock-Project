package com.spring.project_GestionStock.controller;

import java.util.*;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.*;

import com.spring.project_GestionStock.dto.CategoryDTO;
import com.spring.project_GestionStock.model.Category;
import com.spring.project_GestionStock.service.CategoryService;

@RestController
@RequestMapping("/categories")
@CrossOrigin(origins = "*")
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // ----------- CREATE -----------
    @PostMapping
    public CategoryDTO createCategory(@RequestBody CategoryDTO dto) {
        Category saved = categoryService.createCategory(mapToEntity(dto));
        return mapToDTO(saved);
    }

    // ----------- UPDATE -----------
    @PutMapping("/{id}")
    public CategoryDTO updateCategory(@PathVariable Long id, @RequestBody CategoryDTO dto) {
        Category updated = categoryService.updateCategory(id, mapToEntity(dto));
        return mapToDTO(updated);
    }

    // ----------- DELETE -----------
    @DeleteMapping("/{id}")
    public String deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return "Category deleted successfully";
    }

    // ----------- GET BY ID -----------
    @GetMapping("/{id}")
    public CategoryDTO getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryById(id)
                .map(this::mapToDTO)
                .orElse(null); // ou tu peux throw une exception
    }

    // ----------- GET ALL -----------
    @GetMapping
    public List<CategoryDTO> getAllCategories() {
        return categoryService.getAllCategories()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    // ----------- MAPPERS -----------
    private CategoryDTO mapToDTO(Category category) {
        CategoryDTO dto = new CategoryDTO();
        dto.setId(category.getId());
        dto.setName(category.getName());
        dto.setDescription(category.getDescription());
        dto.setProducts(null);  
        return dto;
    }

    private Category mapToEntity(CategoryDTO dto) {
        Category c = new Category();
        c.setId(dto.getId());
        c.setName(dto.getName());
        c.setDescription(dto.getDescription());
        return c;
    }
}
