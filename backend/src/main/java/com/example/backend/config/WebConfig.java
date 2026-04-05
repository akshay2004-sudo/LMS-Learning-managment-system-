package com.example.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {

        // Use the absolute path that matches MentorCourseController
        String uploadsPath = "file:///D:/codes/backend/uploads/";

        registry.addResourceHandler("/notes/**")
                .addResourceLocations(uploadsPath + "notes/");

        registry.addResourceHandler("/uploads/videos/**")
                .addResourceLocations(uploadsPath + "videos/");

        registry.addResourceHandler("/images/**")
                .addResourceLocations(uploadsPath + "images/");
                
         registry.addResourceHandler("/uploads/videos/**")
        .addResourceLocations("file:D:/codes/backend/uploads/videos/");

    }
}
