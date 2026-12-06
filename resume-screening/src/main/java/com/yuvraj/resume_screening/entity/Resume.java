package com.yuvraj.resume_screening.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;
    private String candidateName;
    private String email;
    private String skills;
    @Column(columnDefinition = "TEXT")
    private String projects;
    private double experience;
    @Column(columnDefinition = "TEXT")
    private String experienceDetails;
    private String education;
    @jakarta.persistence.Column(columnDefinition = "TEXT")
    private String resumeText;
}