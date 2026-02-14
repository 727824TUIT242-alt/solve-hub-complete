package com.solvehub.repository;

import com.solvehub.entity.Problem;
import com.solvehub.entity.Problem.ProblemStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {
    List<Problem> findByStatus(ProblemStatus status);
    List<Problem> findByCreatedById(Long userId);
    List<Problem> findByStatusOrderByCreatedAtDesc(ProblemStatus status);
}
