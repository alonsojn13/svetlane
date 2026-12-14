package com.example.demo.features.contact.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;

// It's not complicated, we're just want max 100 contacts.
public record ContactSearchRequest(
        @Size(max = 100)
        String query,

        @Min(1)
        @Max(100)
        Integer limit
) {
    
    // A limit by default
    public ContactSearchRequest {
        if (limit == null) {
            limit = 20;
        }
    }
}