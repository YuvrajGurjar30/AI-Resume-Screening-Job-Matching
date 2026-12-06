
package com.yuvraj.resume_screening.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String jobTitle;

    @Column(columnDefinition = "TEXT")
    private String requiredSkills;

    private double experienceRequired;

    @Column(columnDefinition = "TEXT")
    private String jobDescription;
}
