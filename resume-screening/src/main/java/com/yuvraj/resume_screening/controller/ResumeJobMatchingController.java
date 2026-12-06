
package com.yuvraj.resume_screening.controller;

import com.yuvraj.resume_screening.dto.MatchResult;
import com.yuvraj.resume_screening.service.ResumeJobMatchingService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/matching")
@CrossOrigin(origins = "*")
public class ResumeJobMatchingController {

    private final ResumeJobMatchingService matchingService;

    public ResumeJobMatchingController(
            ResumeJobMatchingService matchingService) {
        this.matchingService = matchingService;
    }

    @GetMapping("/{resumeId}/{jobId}")
    public MatchResult matchResumeWithJob(
            @PathVariable Long resumeId,
            @PathVariable Long jobId) {

        return matchingService.matchResumeWithJob(resumeId, jobId);
    }

    @GetMapping("/rank/{jobId}")
    public java.util.List<MatchResult> rankResumesForJob(
            @PathVariable Long jobId) {

        return matchingService.rankResumesForJob(jobId);
    }

}
