package com.example.demo.features.moderation;

import com.example.demo.features.moderation.dto.CreateReportRequest;
import com.example.demo.features.moderation.dto.ReportSearchRequest;
import com.example.demo.features.moderation.dto.UpdateReportRequest;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class ModerationController {

    @PostMapping("/reports")
    public ResponseEntity<?> createReport(
            @Valid @RequestBody CreateReportRequest request
    ) {
        return ResponseEntity.status(201).build();
    }

    @GetMapping("/moderation/reports")
    public ResponseEntity<?> getReports(
            @Valid ReportSearchRequest request
    ) {
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/moderation/reports/{reportId}")
    public ResponseEntity<?> updateReport(
            @PathVariable Long reportId,
            @Valid @RequestBody UpdateReportRequest request
    ) {
        return ResponseEntity.ok().build();
    }
}