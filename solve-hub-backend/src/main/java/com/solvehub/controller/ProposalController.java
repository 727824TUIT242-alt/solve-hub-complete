package com.solvehub.controller;

import com.solvehub.dto.ProposalRequest;
import com.solvehub.entity.Proposal;
import com.solvehub.service.ProposalService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proposals")
public class ProposalController {
    
    private final ProposalService proposalService;
    
    @Autowired
    public ProposalController(ProposalService proposalService) {
        this.proposalService = proposalService;
    }
    
    @PostMapping
    @PreAuthorize("hasAnyRole('PROVIDER', 'ADMIN')")
    public ResponseEntity<Proposal> createProposal(@Valid @RequestBody ProposalRequest request) {
        try {
            Proposal proposal = proposalService.createProposal(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(proposal);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/problem/{problemId}")
    public ResponseEntity<List<Proposal>> getProposalsForProblem(@PathVariable Long problemId) {
        List<Proposal> proposals = proposalService.getProposalsForProblem(problemId);
        return ResponseEntity.ok(proposals);
    }
    
    @GetMapping("/my-proposals")
    @PreAuthorize("hasAnyRole('PROVIDER', 'ADMIN')")
    public ResponseEntity<List<Proposal>> getUserProposals() {
        List<Proposal> proposals = proposalService.getUserProposals();
        return ResponseEntity.ok(proposals);
    }
}
