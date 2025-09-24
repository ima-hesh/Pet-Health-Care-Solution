package com.petmarketplace.controller;

import com.petmarketplace.dto.ApiResponse;
import com.petmarketplace.entity.Veterinarian;
import com.petmarketplace.service.VeterinarianService;
import com.petmarketplace.service.FileUploadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/vets")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class VeterinarianController {

    private final VeterinarianService veterinarianService;
    private final FileUploadService fileUploadService;

    // Public endpoints - no authentication required
    @GetMapping
    public ResponseEntity<ApiResponse<List<Veterinarian>>> getAllVets() {
        try {
            List<Veterinarian> vets = veterinarianService.getAllVets();
            return ResponseEntity.ok(ApiResponse.success(vets));
        } catch (Exception e) {
            log.error("Failed to get veterinarians: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Veterinarian>> getVetById(@PathVariable Long id) {
        try {
            Veterinarian vet = veterinarianService.getVetById(id);
            return ResponseEntity.ok(ApiResponse.success(vet));
        } catch (Exception e) {
            log.error("Failed to get veterinarian: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Veterinarian>>> searchVetsByLocation(
            @RequestParam Double latitude,
            @RequestParam Double longitude,
            @RequestParam(defaultValue = "10") Double radius) {
        try {
            List<Veterinarian> vets = veterinarianService.searchVetsByLocation(latitude, longitude, radius);
            return ResponseEntity.ok(ApiResponse.success(vets));
        } catch (Exception e) {
            log.error("Failed to search veterinarians: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/districts")
    public ResponseEntity<ApiResponse<List<String>>> getDistricts() {
        try {
            List<String> districts = veterinarianService.getDistricts();
            return ResponseEntity.ok(ApiResponse.success(districts));
        } catch (Exception e) {
            log.error("Failed to get districts: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Admin endpoints - require ADMIN role
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Veterinarian>> createVeterinarian(@Valid @RequestBody Veterinarian veterinarian) {
        try {
            Veterinarian savedVet = veterinarianService.createVeterinarian(veterinarian);
            return ResponseEntity.ok(ApiResponse.success("Veterinarian created successfully", savedVet));
        } catch (Exception e) {
            log.error("Failed to create veterinarian: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Veterinarian>> updateVeterinarian(@PathVariable Long id,
            @Valid @RequestBody Veterinarian veterinarian) {
        try {
            Veterinarian updatedVet = veterinarianService.updateVeterinarian(id, veterinarian);
            return ResponseEntity.ok(ApiResponse.success("Veterinarian updated successfully", updatedVet));
        } catch (Exception e) {
            log.error("Failed to update veterinarian: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> deleteVeterinarian(@PathVariable Long id) {
        try {
            veterinarianService.deleteVeterinarian(id);
            return ResponseEntity.ok(ApiResponse.success("Veterinarian deleted successfully", "Veterinarian deleted"));
        } catch (Exception e) {
            log.error("Failed to delete veterinarian: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping(value = "/{id}/upload-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<String>> uploadVeterinarianImage(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(ApiResponse.error("File is empty"));
            }

            // Upload file to Cloudinary
            Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "veterinarians");
            String imageUrl = (String) uploadResult.get("secure_url");

            // Update veterinarian with new image URL
            Veterinarian veterinarian = veterinarianService.getVetById(id);
            veterinarian.setImage(imageUrl);
            veterinarianService.updateVeterinarian(id, veterinarian);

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

    // Create veterinarian with optional image upload
    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Veterinarian>> createVeterinarianWithImage(
            @RequestParam("name") String name,
            @RequestParam("specialization") String specialization,
            @RequestParam("clinic") String clinic,
            @RequestParam("address") String address,
            @RequestParam("district") String district,
            @RequestParam(value = "city", required = false) String city,
            @RequestParam("phone") String phone,
            @RequestParam("email") String email,
            @RequestParam(value = "website", required = false) String website,
            @RequestParam(value = "description", required = false) String description,
            @RequestParam(value = "workingHours", required = false) String workingHours,
            @RequestParam(value = "latitude", required = false) Double latitude,
            @RequestParam(value = "longitude", required = false) Double longitude,
            @RequestParam(value = "active", defaultValue = "true") boolean active,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            // Create veterinarian object
            Veterinarian veterinarian = Veterinarian.builder()
                    .name(name)
                    .specialization(specialization)
                    .clinic(clinic)
                    .address(address)
                    .district(district)
                    .city(city)
                    .phone(phone)
                    .email(email)
                    .website(website)
                    .description(description)
                    .workingHours(workingHours)
                    .latitude(latitude)
                    .longitude(longitude)
                    .active(active)
                    .build();

            // Upload image if provided
            if (file != null && !file.isEmpty()) {
                // Validate file type
                String contentType = file.getContentType();
                if (contentType == null || !contentType.startsWith("image/")) {
                    return ResponseEntity.badRequest().body(ApiResponse.error("Only image files are allowed"));
                }

                Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "veterinarians");
                String imageUrl = (String) uploadResult.get("secure_url");
                veterinarian.setImage(imageUrl);
            }

            // Save veterinarian
            Veterinarian savedVet = veterinarianService.createVeterinarian(veterinarian);
            return ResponseEntity.ok(ApiResponse.success("Veterinarian created successfully", savedVet));
        } catch (IOException e) {
            log.error("Failed to upload veterinarian image during creation: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Failed to create veterinarian with image: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
