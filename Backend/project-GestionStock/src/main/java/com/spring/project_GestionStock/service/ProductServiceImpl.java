package com.spring.project_GestionStock.service;

import com.spring.project_GestionStock.dto.CategoryDTO;
import com.spring.project_GestionStock.dto.ProductDTO;
import com.spring.project_GestionStock.model.Product;
import com.spring.project_GestionStock.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // --- Convertir Product en ProductDTO ---
    public ProductDTO toDTO(Product product) {
        if (product == null) return null;

        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setSku(product.getSku());
        dto.setDescription(product.getDescription());
        dto.setPrice(product.getPrice());
        dto.setStockQuantity(product.getStockQuantity());
        dto.setImageUrl(product.getImageUrl());
        if (product.getCategory() != null) {
			CategoryDTO catDto = new CategoryDTO();
			catDto.setId(product.getCategory().getId());
			catDto.setName(product.getCategory().getName());
			catDto.setDescription(product.getCategory().getDescription());

			dto.setCategory(catDto);
    } else {
        dto.setCategory(null);
    }

    return dto;
}

    // --- Create Product ---
    @Override
    public ProductDTO createProduct(Product product) {
        return toDTO(productRepository.save(product));
    }

    // --- Update Product ---
    @Override
    public ProductDTO updateProduct(Long id, Product product) {
        Product existing = getProductByIdEntity(id);

        existing.setName(product.getName());
        existing.setDescription(product.getDescription());
        existing.setPrice(product.getPrice());
        existing.setStockQuantity(product.getStockQuantity());
        existing.setCategory(product.getCategory());
        existing.setSku(product.getSku());
        existing.setImageUrl(product.getImageUrl());

        return toDTO(productRepository.save(existing));
    }

    // --- Delete Product ---
    @Override
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    // --- Get Product by ID (Entity, interne) ---
    public Product getProductByIdEntity(Long id) {
        return productRepository.findById(id).orElseThrow(
            () -> new RuntimeException("Produit non trouvé avec id: " + id)
        );
    }

    // --- Get Product by ID (DTO) ---
    @Override
    public ProductDTO getProductById(Long id) {
        return toDTO(getProductByIdEntity(id));
    }

    // --- Get all Products ---
    @Override
    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // --- Increase Stock ---
    @Override
    public ProductDTO increaseStock(Long id, int quantity) {
        Product product = getProductByIdEntity(id);
        product.setStockQuantity(product.getStockQuantity() + quantity);
        return toDTO(productRepository.save(product));
    }

    // --- Decrease Stock ---
    @Override
    public ProductDTO decreaseStock(Long id, int quantity) {
        Product product = getProductByIdEntity(id);

        if (product.getStockQuantity() < quantity) {
            throw new RuntimeException("Stock insuffisant !");
        }

        product.setStockQuantity(product.getStockQuantity() - quantity);
        return toDTO(productRepository.save(product));
    }

    // --- Get Low Stock Products ---
    @Override
    public List<ProductDTO> getLowStockProducts() {
        return productRepository.findAll()
                .stream()
                .filter(p -> p.getStockQuantity() < 20) // ou p.getSeuilAlerte() si tu ajoutes
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // --- Search Products by keyword ---
    @Override
    public List<ProductDTO> searchProducts(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
}
