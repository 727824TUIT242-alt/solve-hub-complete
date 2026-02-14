package com.solvehub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public class ProposalRequest {
    @NotBlank(message = "Message is required")
    private String message;
    
    @NotNull(message = "Estimated cost is required")
    @Positive(message = "Estimated cost must be positive")
    private BigDecimal estimatedCost;
    
    @NotBlank(message = "Timeline is required")
    private String timeline;
    
    @NotNull(message = "Problem ID is required")
    private Long problemId;
    
    public ProposalRequest() {}
    
    public ProposalRequest(String message, BigDecimal estimatedCost, String timeline, Long problemId) {
        this.message = message;
        this.estimatedCost = estimatedCost;
        this.timeline = timeline;
        this.problemId = problemId;
    }
    
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    
    public BigDecimal getEstimatedCost() { return estimatedCost; }
    public void setEstimatedCost(BigDecimal estimatedCost) { this.estimatedCost = estimatedCost; }
    
    public String getTimeline() { return timeline; }
    public void setTimeline(String timeline) { this.timeline = timeline; }
    
    public Long getProblemId() { return problemId; }
    public void setProblemId(Long problemId) { this.problemId = problemId; }
}
