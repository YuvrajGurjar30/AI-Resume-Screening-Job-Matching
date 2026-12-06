package com.yuvraj.resume_screening.service;

import com.yuvraj.resume_screening.dto.MatchResult;
import com.yuvraj.resume_screening.entity.Job;
import com.yuvraj.resume_screening.entity.Resume;
import com.yuvraj.resume_screening.repository.JobRepository;
import com.yuvraj.resume_screening.repository.ResumeRepository;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ResumeJobMatchingService {

    private final ResumeRepository resumeRepository;
    private final JobRepository jobRepository;

    public ResumeJobMatchingService(
            ResumeRepository resumeRepository,
            JobRepository jobRepository) {
        this.resumeRepository = resumeRepository;
        this.jobRepository = jobRepository;
    }

    public MatchResult matchResumeWithJob(Long resumeId, Long jobId) {

        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new RuntimeException("Resume not found"));

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));


        Set<String> candidateSkills = Arrays.stream(
                        resume.getSkills() == null
                                ? new String[0]
                                : resume.getSkills().split(","))
                .map(skill -> skill.trim().toLowerCase(Locale.ROOT))
                .filter(skill -> !skill.isEmpty())
                .collect(Collectors.toSet());


        List<String> requiredSkills = Arrays.stream(
                        job.getRequiredSkills() == null
                                ? new String[0]
                                : job.getRequiredSkills().split(","))
                .map(String::trim)
                .filter(skill -> !skill.isEmpty())
                .distinct()
                .toList();

        List<String> matchedSkills = requiredSkills.stream()
                .filter(skill -> candidateSkills.contains(
                        skill.toLowerCase(Locale.ROOT)))
                .toList();

        List<String> missingSkills = requiredSkills.stream()
                .filter(skill -> !candidateSkills.contains(
                        skill.toLowerCase(Locale.ROOT)))
                .toList();

        double matchingPercentage = requiredSkills.isEmpty()
                ? 0.0
                : (matchedSkills.size() * 100.0) / requiredSkills.size();

        return new MatchResult(
                resume.getCandidateName(),
                job.getJobTitle(),
                Math.round(matchingPercentage * 100.0) / 100.0,
                matchedSkills,
                missingSkills
        );
    }


    public List<MatchResult> rankResumesForJob(Long jobId) {

        jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        return resumeRepository.findAll().stream()

                // Ignore incomplete resumes
                .filter(resume ->
                        resume.getCandidateName() != null
                                && !resume.getCandidateName().isBlank()
                                && resume.getSkills() != null
                                && !resume.getSkills().isBlank()
                )

                // Keep only the latest resume for each email
                .collect(Collectors.toMap(
                        resume -> resume.getEmail() == null
                                || resume.getEmail().isBlank()
                                ? "resume-" + resume.getId()
                                : resume.getEmail().trim().toLowerCase(Locale.ROOT),
                        resume -> resume,
                        (first, second) ->
                                first.getId() > second.getId() ? first : second
                ))

                .values()
                .stream()

                // Calculate matching percentage
                .map(resume ->
                        matchResumeWithJob(resume.getId(), jobId)
                )

                // Highest matching percentage first
                .sorted((a, b) -> Double.compare(
                        b.matchingPercentage(),
                        a.matchingPercentage()
                ))

                .toList();
    }
}
