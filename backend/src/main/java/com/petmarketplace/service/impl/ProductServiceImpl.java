package com.petmarketplace.service.impl;

import com.petmarketplace.entity.Product;
import com.petmarketplace.repository.ProductRepository;
import com.petmarketplace.service.ProductService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public List<Product> getAllProducts(String category, String search) {
        log.info("Getting products with category: {} and search: {}", category, search);

        if (category != null && !category.trim().isEmpty() && search != null && !search.trim().isEmpty()) {
            return productRepository.findByCategoryAndSearchAndActiveTrue(category, search);
        } else if (category != null && !category.trim().isEmpty()) {
            return productRepository.findByCategoryAndActiveTrue(category);
        } else if (search != null && !search.trim().isEmpty()) {
            return productRepository.findBySearchTermAndActiveTrue(search);
        } else {
            return productRepository.findByActiveTrue();
        }
    }

    @Override
    public List<Product> getAllProductsForAdmin() {
        log.info("Getting all products for admin (including inactive)");
        return productRepository.findAll();
    }

    @Override
    public Product getProductById(Long id) {
        log.info("Getting product with id: {}", id);
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    @Override
    public List<String> getCategories() {
        log.info("Getting all product categories");
        return productRepository.findDistinctCategories();
    }

    @Override
    public Product createProduct(Product product) {
        log.info("Creating new product: {}", product.getName());
        product.setActive(true);
        return productRepository.save(product);
    }

    @Override
    public Product updateProduct(Long id, Product productDetails) {
        log.info("Updating product with id: {}", id);
        Product existingProduct = getProductById(id);

        existingProduct.setName(productDetails.getName());
        existingProduct.setDescription(productDetails.getDescription());
        existingProduct.setPrice(productDetails.getPrice());
        existingProduct.setCategory(productDetails.getCategory());
        existingProduct.setBrand(productDetails.getBrand());
        existingProduct.setImage(productDetails.getImage());
        existingProduct.setStockQuantity(productDetails.getStockQuantity());
        existingProduct.setTags(productDetails.getTags());
        existingProduct.setActive(productDetails.isActive());

        return productRepository.save(existingProduct);
    }

    @Override
    public void deleteProduct(Long id) {
        log.info("Deleting product with id: {}", id);
        Product product = getProductById(id);
        product.setActive(false);
        productRepository.save(product);
    }
}
