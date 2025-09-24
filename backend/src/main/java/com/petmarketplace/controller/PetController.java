package com.petmarketplace.controller;

import com.petmarketplace.dto.ApiResponse;
import com.petmarketplace.entity.MedicalRecord;
import com.petmarketplace.entity.Pet;
import com.petmarketplace.entity.Vaccination;
import com.petmarketplace.service.FileUploadService;
import com.petmarketplace.service.PetService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/pets")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "*")
public class PetController {

    private final PetService petService;
    private final FileUploadService fileUploadService;

    // Get all pets for current user
    @GetMapping
    public ResponseEntity<ApiResponse<List<Pet>>> getUserPets(Authentication authentication) {
        try {
            List<Pet> pets = petService.getUserPets(authentication.getName());
            return ResponseEntity.ok(ApiResponse.success(pets));
        } catch (Exception e) {
            log.error("Failed to get user pets: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Admin endpoint - Get all pets
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<Pet>>> getAllPets() {
        try {
            List<Pet> pets = petService.getAllPets();
            return ResponseEntity.ok(ApiResponse.success(pets));
        } catch (Exception e) {
            log.error("Failed to get all pets: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Get pet by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Pet>> getPetById(@PathVariable Long id, Authentication authentication) {
        try {
            Pet pet = petService.getPetById(id, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success(pet));
        } catch (Exception e) {
            log.error("Failed to get pet: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Add new pet
    @PostMapping
    public ResponseEntity<ApiResponse<Pet>> addPet(@Valid @RequestBody Pet pet, Authentication authentication) {
        try {
            Pet savedPet = petService.addPet(pet, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Pet added successfully", savedPet));
        } catch (Exception e) {
            log.error("Failed to add pet: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Update pet
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Pet>> updatePet(@PathVariable Long id, @Valid @RequestBody Pet pet,
            Authentication authentication) {
        try {
            Pet updatedPet = petService.updatePet(id, pet, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Pet updated successfully", updatedPet));
        } catch (Exception e) {
            log.error("Failed to update pet: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Delete pet
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<String>> deletePet(@PathVariable Long id, Authentication authentication) {
        try {
            petService.deletePet(id, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Pet deleted successfully", "Pet deleted"));
        } catch (Exception e) {
            log.error("Failed to delete pet: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Add medical record
    @PostMapping("/{id}/medical-records")
    public ResponseEntity<ApiResponse<MedicalRecord>> addMedicalRecord(
            @PathVariable Long id,
            @Valid @RequestBody MedicalRecord record,
            Authentication authentication) {
        try {
            MedicalRecord savedRecord = petService.addMedicalRecord(id, record, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Medical record added successfully", savedRecord));
        } catch (Exception e) {
            log.error("Failed to add medical record: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Add vaccination
    @PostMapping("/{id}/vaccinations")
    public ResponseEntity<ApiResponse<Vaccination>> addVaccination(
            @PathVariable Long id,
            @Valid @RequestBody Vaccination vaccination,
            Authentication authentication) {
        try {
            Vaccination savedVaccination = petService.addVaccination(id, vaccination, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Vaccination added successfully", savedVaccination));
        } catch (Exception e) {
            log.error("Failed to add vaccination: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Upload pet avatar/image
    @PostMapping(value = "/{id}/upload-avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<String>> uploadPetAvatar(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(ApiResponse.error("File is empty"));
            }

            // Validate file type (optional - you can add more specific validation)
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest().body(ApiResponse.error("Only image files are allowed"));
            }

            // Upload file to Cloudinary
            Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "pets");
            String imageUrl = (String) uploadResult.get("secure_url");

            // Update pet with new avatar URL
            Pet pet = petService.getPetById(id, authentication.getName());
            pet.setAvatar(imageUrl);
            petService.updatePet(id, pet, authentication.getName());

            return ResponseEntity.ok(ApiResponse.success("Pet avatar uploaded successfully", imageUrl));
        } catch (IOException e) {
            log.error("Failed to upload pet avatar: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to upload avatar: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Error processing avatar upload: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    // Create pet with image upload (alternative endpoint for creating pet with
    // image in one request)
    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Pet>> addPetWithImage(
            @RequestParam("name") String name,
            @RequestParam("type") String type,
            @RequestParam("age") Integer age,
            @RequestParam(value = "breed", required = false) String breed,
            @RequestParam(value = "weight", required = false) Double weight,
            @RequestParam(value = "color", required = false) String color,
            @RequestParam(value = "microchipId", required = false) String microchipId,
            @RequestParam(value = "file", required = false) MultipartFile file,
            Authentication authentication) {
        try {
            // Create pet object
            Pet pet = Pet.builder()
                    .name(name)
                    .type(type)
                    .age(age)
                    .breed(breed)
                    .weight(weight)
                    .color(color)
                    .microchipId(microchipId)
                    .build();

            // Upload image if provided
            if (file != null && !file.isEmpty()) {
                // Validate file type
                String contentType = file.getContentType();
                if (contentType == null || !contentType.startsWith("image/")) {
                    return ResponseEntity.badRequest().body(ApiResponse.error("Only image files are allowed"));
                }

                Map<String, Object> uploadResult = fileUploadService.uploadFile(file.getBytes(), "pets");
                String imageUrl = (String) uploadResult.get("secure_url");
                pet.setAvatar(imageUrl);
            }

            // Save pet
            Pet savedPet = petService.addPet(pet, authentication.getName());
            return ResponseEntity.ok(ApiResponse.success("Pet added successfully with image", savedPet));
        } catch (IOException e) {
            log.error("Failed to upload pet image during creation: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(ApiResponse.error("Failed to upload image: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Failed to add pet with image: {}", e.getMessage());
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
