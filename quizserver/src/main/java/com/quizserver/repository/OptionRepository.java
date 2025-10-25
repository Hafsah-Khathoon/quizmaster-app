package com.quizserver.repository;

import com.quizserver.entities.Option;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OptionRepository extends JpaRepository<Option, Long> {
    
    List<Option> findByQuestionIdOrderById(Long questionId);
    List<Option> findByQuestionId(Long questionId);
}




