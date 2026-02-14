package com.solvehub.repository;

import com.solvehub.entity.Proposal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProposalRepository extends JpaRepository<Proposal, Long> {
    List<Proposal> findByProblemId(Long problemId);
    List<Proposal> findByProviderId(Long providerId);
    List<Proposal> findByProblemIdOrderByCreatedAtDesc(Long problemId);
}
