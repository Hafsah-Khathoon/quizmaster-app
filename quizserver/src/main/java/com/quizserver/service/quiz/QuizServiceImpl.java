package com.quizserver.service.quiz;

import com.quizserver.entities.*;
import com.quizserver.repository.*;
import com.quizserver.entities.UserAnswerSubmission;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class QuizServiceImpl implements QuizService {

    @Autowired
    private QuizRepository quizRepository;
    
    @Autowired
    private QuestionRepository questionRepository;
    
    @Autowired
    private OptionRepository optionRepository;
    
    @Autowired
    private QuizAttemptRepository quizAttemptRepository;
    
    @Autowired
    private UserAnswerRepository userAnswerRepository;

    @Override
    public List<Quiz> getAllQuizzes() {
        return quizRepository.findByOrderByCreatedAtDesc();
    }

    @Override
    public Quiz getQuizById(Long id) {
        Optional<Quiz> quizOpt = quizRepository.findById(id);
        if (quizOpt.isPresent()) {
            Quiz quiz = quizOpt.get();
            // Load questions and options for the quiz
            List<Question> questions = questionRepository.findByQuizId(id);
            for (Question question : questions) {
                List<Option> options = optionRepository.findByQuestionIdOrderById(question.getId());
                question.setOptions(options);
            }
            quiz.setQuestions(questions);
            return quiz;
        }
        return null;
    }

    @Override
    public Quiz createQuiz(Quiz quiz) {
        return quizRepository.save(quiz);
    }

    @Override
    public Quiz updateQuiz(Long id, Quiz quiz) {
        Optional<Quiz> existingQuiz = quizRepository.findById(id);
        if (existingQuiz.isPresent()) {
            quiz.setId(id);
            return quizRepository.save(quiz);
        }
        return null;
    }

    @Override
    public void deleteQuiz(Long id) {
        quizRepository.deleteById(id);
    }

    @Override
    public List<QuizAttempt> getQuizAttemptsByUser(Long userId) {
        return quizAttemptRepository.findByUserIdOrderByAttemptDateDesc(userId);
    }

    @Override
    public List<QuizAttempt> getQuizAttemptsByQuiz(Long quizId) {
        return quizAttemptRepository.findByQuizIdOrderByAttemptDateDesc(quizId);
    }

    @Override
    public QuizAttempt submitQuizAttempt(Long userId, Long quizId, List<UserAnswerSubmission> answers) {
        Quiz quiz = getQuizById(quizId);
        if (quiz == null) {
            return null;
        }

        // Create quiz attempt
        QuizAttempt attempt = new QuizAttempt();
        attempt.setUser(new User());
        attempt.getUser().setId(userId);
        attempt.setQuiz(quiz);
        attempt.setTotalQuestions(quiz.getTotalQuestions());
        
        int correctAnswers = 0;
        int totalTimeSpent = 0;

        // Process each answer
        for (UserAnswerSubmission answerSubmission : answers) {
            UserAnswer userAnswer = new UserAnswer();
            userAnswer.setQuizAttempt(attempt);
            
            Question question = questionRepository.findById(answerSubmission.getQuestionId()).orElse(null);
            if (question != null) {
                userAnswer.setQuestion(question);
                
                Option selectedOption = optionRepository.findById(answerSubmission.getSelectedOptionId()).orElse(null);
                if (selectedOption != null) {
                    userAnswer.setSelectedOption(selectedOption);
                    userAnswer.setIsCorrect(selectedOption.getIsCorrect());
                    
                    if (selectedOption.getIsCorrect()) {
                        correctAnswers++;
                    }
                }
                
                userAnswer.setTimeSpent(answerSubmission.getTimeSpent());
                totalTimeSpent += answerSubmission.getTimeSpent();
            }
        }

        // Calculate score
        int score = (int) Math.round((double) correctAnswers / quiz.getTotalQuestions() * 100);
        
        attempt.setScore(score);
        attempt.setCorrectAnswers(correctAnswers);
        attempt.setTimeSpent(totalTimeSpent);

        return quizAttemptRepository.save(attempt);
    }
}
