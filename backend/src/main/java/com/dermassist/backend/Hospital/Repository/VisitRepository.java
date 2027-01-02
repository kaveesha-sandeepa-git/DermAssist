package com.dermassist.backend.Hospital.Repository;

import com.dermassist.backend.Hospital.Entity.Visit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface VisitRepository extends JpaRepository<Visit, Long> {
    List<Visit> findByLesionIdAndHospitalIdOrderByVisitedAtAsc(Long lesionId, Long hospitalId);

    Optional<Visit> findTopByLesionIdAndHospitalIdOrderByVisitedAtDesc(Long lesionId, Long hospitalId);


}
