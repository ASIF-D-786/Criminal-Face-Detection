package com.project.criminalfacedetection.utils;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class FileStorageUtil {

    // ✅ Absolute project root
    private static final String BASE_DIR =
            System.getProperty("user.dir") + "/uploads";

    private static final String IMAGE_DIR = BASE_DIR + "/images";
    private static final String VIDEO_RAW_DIR = BASE_DIR + "/videos/raw";
    private static final String CRIMINAL_DIR = BASE_DIR + "/criminals";
    private static final String MISSING_PERSON_DIR = BASE_DIR + "/missing-persons";

    // ================= PUBLIC METHODS =================

    public static String saveImage(MultipartFile file) throws IOException {
        return saveFile(file, IMAGE_DIR);
    }

    public static String saveVideo(MultipartFile file) throws IOException {
        return saveFile(file, VIDEO_RAW_DIR);
    }

    public static String saveCriminalImage(MultipartFile file) throws IOException {
        return saveFile(file, CRIMINAL_DIR);
    }

    public static String saveMissingPersonImage(MultipartFile file) throws IOException {
        return saveFile(file, MISSING_PERSON_DIR);
    }

    // ================= PRIVATE CORE METHOD =================
    private static String saveFile(MultipartFile file, String targetDir)
            throws IOException {

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }

        Path uploadPath = Paths.get(targetDir);

        // ✅ ALWAYS create directories
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String filename =
                System.currentTimeMillis() + "_" + file.getOriginalFilename();

        Path filePath = uploadPath.resolve(filename);
        file.transferTo(filePath.toFile());

        // Return relative path (DB-safe)
        return targetDir.replace(System.getProperty("user.dir") + "/", "")
                + "/" + filename;
    }
}
