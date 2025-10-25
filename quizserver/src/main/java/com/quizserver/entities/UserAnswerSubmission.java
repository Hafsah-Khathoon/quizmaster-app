package com.quizserver.entities;

public class UserAnswerSubmission {
    private Long questionId;
    private Long selectedOptionId;
    private Integer timeSpent;
    
    // Constructors
    public UserAnswerSubmission() {}
    
    public UserAnswerSubmission(Long questionId, Long selectedOptionId, Integer timeSpent) {
        this.questionId = questionId;
        this.selectedOptionId = selectedOptionId;
        this.timeSpent = timeSpent;
    }
    
    // Getters and setters
    public Long getQuestionId() { 
        return questionId; 
    }
    
    public void setQuestionId(Long questionId) { 
        this.questionId = questionId; 
    }
    
    public Long getSelectedOptionId() { 
        return selectedOptionId; 
    }
    
    public void setSelectedOptionId(Long selectedOptionId) { 
        this.selectedOptionId = selectedOptionId; 
    }
    
    public Integer getTimeSpent() { 
        return timeSpent; 
    }
    
    public void setTimeSpent(Integer timeSpent) { 
        this.timeSpent = timeSpent; 
    }
}











