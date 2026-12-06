package com.yuvraj.resume_screening.dto;

import java.util.List;

public record MatchResult(
        String candidateName,
        String jobTitle,
        double matchingPercentage,
        List<String> matchedSkills,
        List<String> missingSkills
) {
}
