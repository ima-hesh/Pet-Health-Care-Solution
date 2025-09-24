package com.petmarketplace.controller;

import com.petmarketplace.dto.ApiResponse;
import com.petmarketplace.entity.Product;
import com.petmarketplace.service.FileUploadService;
import com.petmarketplace.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class ProductController {

    private final ProductService productService;
    private final FileUploadService fileUploadService;

    // Public endpoints - no authentication required
    @GetMapping
    public ResponseEntity<ApiResponse<List<Product>>> getAllProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        try {
            List<Product> products = productService.getAllProducts(category, search);
            return ResponseEntity.ok(ApiResponse.success(products));
        } catch (Exception e) {
            log.error("Failed to get products: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Product>> getProductById(@PathVariable Long id) {
        try {
            Product product = productService.getProductById(id);
            return ResponseEntity.ok(ApiResponse.success(product));
        } catch (Exception e) {
            log.error("Failed to get product: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<String>>> getCategories() {
        try {
            List<String> categories = productService.getCategories();
            return ResponseEntity.ok(ApiResponse.success(categories));
        } catch (Exception e) {
            log.error("Failed to get categories: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Admin endpoint - get all products including inactive ones
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Product>>> getAllProductsForAdmin() {
        try {
            List<Product> products = productService.getAllProductsForAdmin();
            return ResponseEntity.ok(ApiResponse.success(products));
        } catch (Exception e) {
            log.error("Failed to get all products for admin: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Admin endpoints - require ADMIN role
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Product>> createProduct(@Valid @RequestBody Product product) {
        try {
            Product savedProduct = productService.createProduct(product);
            return ResponseEntity.ok(ApiResponse.success("Product created successfully", savedProduct));
        } catch (Exception e) {
            log.error("Failed to create product: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Product>> updateProduct(@PathVariable Long id,
            @Valid @RequestBody Product product) {
        try {
            Product updatedProduct = productService.updateProduct(id, product);
            return ResponseEntity.ok(ApiResponse.success("Product updated successfully", updatedProduct));
        } catch (Exception e) {
            log.error("Failed to update product: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteProduct(@PathVariable Long id) {
        try {
            // Get product first to check if it has an image
            Product product = productService.getProductById(id);
            if (product.getImage() != null && !product.getImage().isEmpty()) {
                // Extract public ID from the URL if needed, or store public ID in a separate
                // field
                // For now, we'll just log a message
                log.info("Note: Product has an associated image that should be deleted from Cloudinary");
            }

            productService.deleteProduct(id);
            return ResponseEntity.ok(ApiResponse.success("Product deleted successfully", "Product deleted"));
        } catch (Exception e) {
            log.error("Failed to delete product: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping(value = "/{id}/upload-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> uploadProductImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(ApiResponse.error("File is empty"));
            }

            // Upload file to Cloudinary
            @SuppressWarnings("unchecked")
            Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "products");
            String imageUrl = (String) uploadResult.get("secure_url");

            // Update product with new image URL
            Product product = productService.getProductById(id);
            product.setImage(imageUrl);
            productService.updateProduct(id, product);

            return ResponseEntity.ok(ApiResponse.success("Image uploaded successfully", imageUrl));
        } catch (IOException e) {
            log.error("Failed to upload image: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Error processing image upload: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Create product with optional image upload (single endpoint)
    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Product>> createProductWithImage(
            @RequestParam("name") String name,
            @RequestParam("price") String priceStr,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "category", required = false) String category,
            @RequestParam(value = "brand", required = false) String brand,
            @RequestParam(value = "stockQuantity", required = false) String stockQuantityStr,
            @RequestParam(value = "tags", required = false) String tags,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            // Parse numeric fields
            BigDecimal price;
            try {
                price = new BigDecimal(priceStr);
            } catch (NumberFormatException e) {
                return ResponseEntity.badRequest().body(ApiResponse.error("Invalid price format"));
            }

            Integer stockQuantity = null;
            if (stockQuantityStr != null && !stockQuantityStr.trim().isEmpty()) {
                try {
                    stockQuantity = Integer.parseInt(stockQuantityStr);
                } catch (NumberFormatException e) {
                    return ResponseEntity.badRequest().body(ApiResponse.error("Invalid stock quantity format"));
                }
            }

            // Create product object
            Product product = Product.builder()
                    .name(name)
                    .description(description)
                    .price(price)
                    .category(category)
                    .brand(brand)
                    .stockQuantity(stockQuantity)
                    .tags(tags)
                    .build();

            // Upload image if provided
            if (file != null && !file.isEmpty()) {
                // Validate file type
                String contentType = file.getContentType();
                if (contentType == null || !contentType.startsWith("image/")) {
                    return ResponseEntity.badRequest().body(ApiResponse.error("Only image files are allowed"));
                }

                @SuppressWarnings("unchecked")
                Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "products");
                String imageUrl = (String) uploadResult.get("secure_url");
                product.setImage(imageUrl);
            }

            // Save product
            Product savedProduct = productService.createProduct(product);
            return ResponseEntity.ok(ApiResponse.success("Product created successfully", savedProduct));
        } catch (IOException e) {
            log.error("Failed to upload product image during creation: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Failed to create product with image: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
