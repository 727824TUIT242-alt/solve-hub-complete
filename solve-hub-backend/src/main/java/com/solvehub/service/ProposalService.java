package com.solvehub.service;

import com.solvehub.dto.ProposalRequest;
import com.solvehub.entity.Problem;
import com.solvehub.entity.Proposal;
import com.solvehub.entity.User;
import com.solvehub.repository.ProblemRepository;
import com.solvehub.repository.ProposalRepository;
import com.solvehub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProposalService {
    
    private final ProposalRepository proposalRepository;
    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    
    @Autowired
    public ProposalService(ProposalRepository proposalRepository, ProblemRepository problemRepository, UserRepository userRepository) {
        this.proposalRepository = proposalRepository;
        this.problemRepository = problemRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public Proposal createProposal(ProposalRequest request) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getRole() != User.UserRole.PROVIDER && user.getRole() != User.UserRole.ADMIN) {
            throw new RuntimeException("Only providers can submit proposals");
        }
        
        Problem problem = problemRepository.findById(request.getProblemId())
            .orElseThrow(() -> new RuntimeException("Problem not found"));
        
        if (problem.getStatus() == Problem.ProblemStatus.CLOSED) {
            throw new RuntimeException("Cannot submit proposal to a closed problem");
        }
        
        Proposal proposal = new Proposal();
        proposal.setMessage(request.getMessage());
        proposal.setEstimatedCost(request.getEstimatedCost());
        proposal.setTimeline(request.getTimeline());
        proposal.setProblem(problem);
        proposal.setProvider(user);
        
        return proposalRepository.save(proposal);
    }
    
    public List<Proposal> getProposalsForProblem(Long problemId) {
        return proposalRepository.findByProblemIdOrderByCreatedAtDesc(problemId);
    }
    
    public List<Proposal> getUserProposals() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        return proposalRepository.findByProviderId(user.getId());
    }
}
