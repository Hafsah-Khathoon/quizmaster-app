package com.quizserver.service;

import com.quizserver.entities.*;
import com.quizserver.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.util.Arrays;
import java.util.List;

@Service
public class DataInitializationService {

    @Autowired
    private QuizRepository quizRepository;
    
    @Autowired
    private QuestionRepository questionRepository;
    
    @Autowired
    private OptionRepository optionRepository;

    @PostConstruct
    public void initializeData() {
        // Check if data already exists
        if (quizRepository.count() > 0) {
            return;
        }

        // Create sample quiz
        Quiz quiz = new Quiz();
        quiz.setTitle("General Knowledge Quiz");
        quiz.setDescription("Test your general knowledge with this fun quiz!");
        quiz.setTimeLimit(10); // 10 minutes
        quiz.setTotalQuestions(5);
        quiz = quizRepository.save(quiz);

        // Create questions and options
        createQuestion1(quiz);
        createQuestion2(quiz);
        createQuestion3(quiz);
        createQuestion4(quiz);
        createQuestion5(quiz);
    }

    private void createQuestion1(Quiz quiz) {
        Question question = new Question();
        question.setQuestionText("What is the capital of France?");
        question.setQuestionType("MULTIPLE_CHOICE");
        question.setPoints(20);
        question.setQuiz(quiz);
        question = questionRepository.save(question);

        // Create options
        Option option1 = new Option();
        option1.setOptionText("London");
        option1.setIsCorrect(false);
        option1.setQuestion(question);
        optionRepository.save(option1);

        Option option2 = new Option();
        option2.setOptionText("Paris");
        option2.setIsCorrect(true);
        option2.setQuestion(question);
        optionRepository.save(option2);

        Option option3 = new Option();
        option3.setOptionText("Berlin");
        option3.setIsCorrect(false);
        option3.setQuestion(question);
        optionRepository.save(option3);

        Option option4 = new Option();
        option4.setOptionText("Madrid");
        option4.setIsCorrect(false);
        option4.setQuestion(question);
        optionRepository.save(option4);
    }

    private void createQuestion2(Quiz quiz) {
        Question question = new Question();
        question.setQuestionText("Which planet is known as the Red Planet?");
        question.setQuestionType("MULTIPLE_CHOICE");
        question.setPoints(20);
        question.setQuiz(quiz);
        question = questionRepository.save(question);

        Option option1 = new Option();
        option1.setOptionText("Venus");
        option1.setIsCorrect(false);
        option1.setQuestion(question);
        optionRepository.save(option1);

        Option option2 = new Option();
        option2.setOptionText("Mars");
        option2.setIsCorrect(true);
        option2.setQuestion(question);
        optionRepository.save(option2);

        Option option3 = new Option();
        option3.setOptionText("Jupiter");
        option3.setIsCorrect(false);
        option3.setQuestion(question);
        optionRepository.save(option3);

        Option option4 = new Option();
        option4.setOptionText("Saturn");
        option4.setIsCorrect(false);
        option4.setQuestion(question);
        optionRepository.save(option4);
    }

    private void createQuestion3(Quiz quiz) {
        Question question = new Question();
        question.setQuestionText("What is 2 + 2?");
        question.setQuestionType("MULTIPLE_CHOICE");
        question.setPoints(20);
        question.setQuiz(quiz);
        question = questionRepository.save(question);

        Option option1 = new Option();
        option1.setOptionText("3");
        option1.setIsCorrect(false);
        option1.setQuestion(question);
        optionRepository.save(option1);

        Option option2 = new Option();
        option2.setOptionText("4");
        option2.setIsCorrect(true);
        option2.setQuestion(question);
        optionRepository.save(option2);

        Option option3 = new Option();
        option3.setOptionText("5");
        option3.setIsCorrect(false);
        option3.setQuestion(question);
        optionRepository.save(option3);

        Option option4 = new Option();
        option4.setOptionText("6");
        option4.setIsCorrect(false);
        option4.setQuestion(question);
        optionRepository.save(option4);
    }

    private void createQuestion4(Quiz quiz) {
        Question question = new Question();
        question.setQuestionText("Which ocean is the largest?");
        question.setQuestionType("MULTIPLE_CHOICE");
        question.setPoints(20);
        question.setQuiz(quiz);
        question = questionRepository.save(question);

        Option option1 = new Option();
        option1.setOptionText("Atlantic");
        option1.setIsCorrect(false);
        option1.setQuestion(question);
        optionRepository.save(option1);

        Option option2 = new Option();
        option2.setOptionText("Pacific");
        option2.setIsCorrect(true);
        option2.setQuestion(question);
        optionRepository.save(option2);

        Option option3 = new Option();
        option3.setOptionText("Indian");
        option3.setIsCorrect(false);
        option3.setQuestion(question);
        optionRepository.save(option3);

        Option option4 = new Option();
        option4.setOptionText("Arctic");
        option4.setIsCorrect(false);
        option4.setQuestion(question);
        optionRepository.save(option4);
    }

    private void createQuestion5(Quiz quiz) {
        Question question = new Question();
        question.setQuestionText("Who painted the Mona Lisa?");
        question.setQuestionType("MULTIPLE_CHOICE");
        question.setPoints(20);
        question.setQuiz(quiz);
        question = questionRepository.save(question);

        Option option1 = new Option();
        option1.setOptionText("Vincent van Gogh");
        option1.setIsCorrect(false);
        option1.setQuestion(question);
        optionRepository.save(option1);

        Option option2 = new Option();
        option2.setOptionText("Leonardo da Vinci");
        option2.setIsCorrect(true);
        option2.setQuestion(question);
        optionRepository.save(option2);

        Option option3 = new Option();
        option3.setOptionText("Pablo Picasso");
        option3.setIsCorrect(false);
        option3.setQuestion(question);
        optionRepository.save(option3);

        Option option4 = new Option();
        option4.setOptionText("Michelangelo");
        option4.setIsCorrect(false);
        option4.setQuestion(question);
        optionRepository.save(option4);
    }
}





