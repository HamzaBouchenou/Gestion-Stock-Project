package com.spring.project_GestionStock.service;

import java.util.List;

import com.spring.project_GestionStock.dto.ProductDTO;
import com.spring.project_GestionStock.model.Product;

public interface ProductService {
	
    ProductDTO createProduct(Product product);

    ProductDTO updateProduct(Long id, Product product);

    void deleteProduct(Long id);

    ProductDTO getProductById(Long id);

    List<ProductDTO> getAllProducts();

    ProductDTO increaseStock(Long id, int quantity);

    ProductDTO decreaseStock(Long id, int quantity);

    List<ProductDTO> getLowStockProducts();

    List<ProductDTO> searchProducts(String keyword);

    Product getProductByIdEntity(Long id); 


}
