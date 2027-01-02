package com.dermassist.backend.Hospital.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "lesions")
public class Lesion {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(name = "hospital_id", nullable = false)
    private long hospitalId;

    @Column(name = "patient_id", nullable = false)
    private long patientId;

    private String label;

    @Column(name = "body_side")
    private String bodySide;

    @Column(name = "body_zone")
    private String bodyZone;

    @Column(name = "coord_x")
    private String coordx;

    @Column(name = "coord_y")
    private String coordy;

    @Column(name ="created_at",nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
