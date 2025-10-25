package com.quizserver.service.quiz;

import com.quizserver.entities.Quiz;
import com.quizserver.entities.QuizAttempt;
import com.quizserver.entities.UserAnswerSubmission;

import java.util.List;

public interface QuizService {
    List<Quiz> getAllQuizzes();
    Quiz getQuizById(Long id);
    Quiz createQuiz(Quiz quiz);
    Quiz updateQuiz(Long id, Quiz quiz);
    void deleteQuiz(Long id);
    List<QuizAttempt> getQuizAttemptsByUser(Long userId);
    List<QuizAttempt> getQuizAttemptsByQuiz(Long quizId);
    QuizAttempt submitQuizAttempt(Long userId, Long quizId, List<UserAnswerSubmission> answers);
}

