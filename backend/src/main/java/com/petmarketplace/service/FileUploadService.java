package com.petmarketplace.service;

import java.io.IOException;
import java.util.Map;

public interface FileUploadService {
    Map uploadFile(byte[] file, String folder) throws IOException;
    void deleteFile(String publicId) throws IOException;
}
