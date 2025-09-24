package com.petmarketplace.service;

import com.petmarketplace.entity.Product;

import java.util.List;

public interface ProductService {

    List<Product> getAllProducts(String category, String search);

    List<Product> getAllProductsForAdmin();

    Product getProductById(Long id);

    List<String> getCategories();

    Product createProduct(Product product);

    Product updateProduct(Long id, Product product);

    void deleteProduct(Long id);
}
