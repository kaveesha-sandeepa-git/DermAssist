package com.dermassist.backend.Hospital.Repository;

import com.dermassist.backend.Hospital.Entity.Lesion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LesionRepository extends JpaRepository<Lesion, Long> {
    Optional<Lesion> findByIdAndHospitalId(Long id, Long hospitalId);
}
