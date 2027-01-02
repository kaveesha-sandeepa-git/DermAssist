package com.dermassist.backend.Hospital.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
@Table(name = "visits")
public class Visit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "hospital_id", nullable = false)
    private long hospitalId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lesion_id", nullable = false)
    private Lesion lesion;

    @Column(name = "visited_at", nullable = false)
    private LocalDateTime visitedAt;

    @Column(name = "capture_mode", nullable = false)
    private String captureMode;

    @Column(name = "diameterMm")
    private Double diameterMm;

    @Column(name = "original_image")
    private byte[] originalImage;

    @Column(name = "heatmap_image")
    private byte[] heatMapImage;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "probs_json", columnDefinition = "jsonb")
    private String probsJson;

    @Column(name = "concern_level")
    private String concernLevel;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "fusion_audit", columnDefinition = "jsonb")
    private String fusionAudit;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "rag_citations", columnDefinition = "jsonb")
    private String ragCitation;

    @Column(name = "simulated", nullable = false)
    private boolean simulated;

    @Column(name = "clinician_notes")
    private String clinicianNotes;

    @Column(name = "model_used")
    private String modelUsed;

    @Column(name = "top_class")
    private String topClass;
}
