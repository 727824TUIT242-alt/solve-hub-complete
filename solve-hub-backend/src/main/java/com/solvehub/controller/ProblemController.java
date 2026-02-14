package com.solvehub.controller;

import com.solvehub.dto.ProblemRequest;
import com.solvehub.entity.Problem;
import com.solvehub.service.ProblemService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/problems")
public class ProblemController {
    
    private final ProblemService problemService;
    
    @Autowired
    public ProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }
    
    @PostMapping
    @PreAuthorize("hasAnyRole('SEEKER', 'ADMIN')")
    public ResponseEntity<Problem> createProblem(@Valid @RequestBody ProblemRequest request) {
        try {
            Problem problem = problemService.createProblem(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(problem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<Problem>> getAllProblems(@RequestParam(required = false) String status) {
        List<Problem> problems;
        if ("open".equalsIgnoreCase(status)) {
            problems = problemService.getOpenProblems();
        } else {
            problems = problemService.getAllProblems();
        }
        return ResponseEntity.ok(problems);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Problem> getProblemById(@PathVariable Long id) {
        try {
            Problem problem = problemService.getProblemById(id);
            return ResponseEntity.ok(problem);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @PutMapping("/{id}/close")
    @PreAuthorize("hasAnyRole('SEEKER', 'ADMIN')")
    public ResponseEntity<Problem> closeProblem(@PathVariable Long id) {
        try {
            Problem problem = problemService.closeProblem(id);
            return ResponseEntity.ok(problem);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/my-problems")
    @PreAuthorize("hasAnyRole('SEEKER', 'ADMIN')")
    public ResponseEntity<List<Problem>> getUserProblems() {
        List<Problem> problems = problemService.getUserProblems();
        return ResponseEntity.ok(problems);
    }
}
