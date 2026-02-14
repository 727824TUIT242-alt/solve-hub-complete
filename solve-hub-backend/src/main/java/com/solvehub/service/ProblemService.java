package com.solvehub.service;

import com.solvehub.dto.ProblemRequest;
import com.solvehub.entity.Problem;
import com.solvehub.entity.Problem.ProblemStatus;
import com.solvehub.entity.User;
import com.solvehub.repository.ProblemRepository;
import com.solvehub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProblemService {
    
    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    
    @Autowired
    public ProblemService(ProblemRepository problemRepository, UserRepository userRepository) {
        this.problemRepository = problemRepository;
        this.userRepository = userRepository;
    }
    
    @Transactional
    public Problem createProblem(ProblemRequest request) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getRole() != User.UserRole.SEEKER && user.getRole() != User.UserRole.ADMIN) {
            throw new RuntimeException("Only seekers can post problems");
        }
        
        Problem problem = new Problem();
        problem.setTitle(request.getTitle());
        problem.setDescription(request.getDescription());
        problem.setCategory(request.getCategory());
        problem.setBudget(request.getBudget());
        problem.setDeadline(request.getDeadline());
        problem.setStatus(ProblemStatus.OPEN);
        problem.setCreatedBy(user);
        
        return problemRepository.save(problem);
    }
    
    public List<Problem> getAllProblems() {
        return problemRepository.findAll();
    }
    
    public List<Problem> getOpenProblems() {
        return problemRepository.findByStatusOrderByCreatedAtDesc(ProblemStatus.OPEN);
    }
    
    public Problem getProblemById(Long id) {
        return problemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Problem not found"));
    }
    
    @Transactional
    public Problem closeProblem(Long id) {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        Problem problem = problemRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Problem not found"));
        
        if (!problem.getCreatedBy().getId().equals(user.getId()) && user.getRole() != User.UserRole.ADMIN) {
            throw new RuntimeException("Only the problem creator can close this problem");
        }
        
        problem.setStatus(ProblemStatus.CLOSED);
        return problemRepository.save(problem);
    }
    
    public List<Problem> getUserProblems() {
        String userEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("User not found"));
        
        return problemRepository.findByCreatedById(user.getId());
    }
}
