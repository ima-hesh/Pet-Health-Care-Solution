package com.petmarketplace.service.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.petmarketplace.service.FileUploadService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
@Slf4j
@RequiredArgsConstructor
public class CloudinaryFileUploadServiceImpl implements FileUploadService {

    private final Cloudinary cloudinary;

    @Override
    public Map uploadFile(byte[] file, String folder) throws IOException {
        try {
            Map<String, Object> uploadOptions = ObjectUtils.asMap(
                    "folder", "pet-marketplace/" + folder,
                    "use_filename", true,
                    "unique_filename", true
            );
            
            Map uploadResult = cloudinary.uploader().upload(file, uploadOptions);
            log.info("File uploaded successfully: {}", uploadResult.get("secure_url"));
            return uploadResult;
        } catch (Exception e) {
            log.error("Error uploading file to Cloudinary: {}", e.getMessage());
            throw new IOException("Failed to upload file to Cloudinary", e);
        }
    }

    @Override
    public void deleteFile(String publicId) throws IOException {
        try {
            if (publicId != null && !publicId.isEmpty()) {
                cloudinary.uploader().destroy(publicId, ObjectUtils.emptyMap());
                log.info("File deleted successfully: {}", publicId);
            }
        } catch (Exception e) {
            log.error("Error deleting file from Cloudinary: {}", e.getMessage());
            throw new IOException("Failed to delete file from Cloudinary", e);
        }
    }
}
