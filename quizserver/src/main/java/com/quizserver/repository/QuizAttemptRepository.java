package com.quizserver.repository;

import com.quizserver.entities.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    
    List<QuizAttempt> findByUserIdOrderByAttemptDateDesc(Long userId);
    
    List<QuizAttempt> findByQuizIdOrderByAttemptDateDesc(Long quizId);
    
    List<QuizAttempt> findByUserIdAndQuizIdOrderByAttemptDateDesc(Long userId, Long quizId);
}





