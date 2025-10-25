package com.quizserver.controller;

import com.quizserver.entities.Quiz;
import com.quizserver.entities.QuizAttempt;
import com.quizserver.service.quiz.QuizService;
import com.quizserver.entities.UserAnswerSubmission;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin("*")
public class QuizController {

    @Autowired
    private QuizService quizService;

    @GetMapping("/all")
    public ResponseEntity<List<Quiz>> getAllQuizzes() {
        List<Quiz> quizzes = quizService.getAllQuizzes();
        return new ResponseEntity<>(quizzes, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Quiz> getQuizById(@PathVariable Long id) {
        Quiz quiz = quizService.getQuizById(id);
        if (quiz != null) {
            return new ResponseEntity<>(quiz, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/create")
    public ResponseEntity<Quiz> createQuiz(@RequestBody Quiz quiz) {
        Quiz createdQuiz = quizService.createQuiz(quiz);
        return new ResponseEntity<>(createdQuiz, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Quiz> updateQuiz(@PathVariable Long id, @RequestBody Quiz quiz) {
        Quiz updatedQuiz = quizService.updateQuiz(id, quiz);
        if (updatedQuiz != null) {
            return new ResponseEntity<>(updatedQuiz, HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuiz(@PathVariable Long id) {
        quizService.deleteQuiz(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping("/attempts/user/{userId}")
    public ResponseEntity<List<QuizAttempt>> getQuizAttemptsByUser(@PathVariable Long userId) {
        List<QuizAttempt> attempts = quizService.getQuizAttemptsByUser(userId);
        return new ResponseEntity<>(attempts, HttpStatus.OK);
    }

    @GetMapping("/attempts/quiz/{quizId}")
    public ResponseEntity<List<QuizAttempt>> getQuizAttemptsByQuiz(@PathVariable Long quizId) {
        List<QuizAttempt> attempts = quizService.getQuizAttemptsByQuiz(quizId);
        return new ResponseEntity<>(attempts, HttpStatus.OK);
    }

    @PostMapping("/submit/{userId}/{quizId}")
    public ResponseEntity<QuizAttempt> submitQuizAttempt(
            @PathVariable Long userId,
            @PathVariable Long quizId,
            @RequestBody List<UserAnswerSubmission> answers) {
        QuizAttempt attempt = quizService.submitQuizAttempt(userId, quizId, answers);
        if (attempt != null) {
            return new ResponseEntity<>(attempt, HttpStatus.CREATED);
        }
        return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
    }
}
