package com.quizserver.service.user;

import com.quizserver.entities.User;
import com.quizserver.enums.UserRole;
import com.quizserver.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    // Create an admin user if not exists
    @PostConstruct
    private void createAdminUser() {
        User existingAdmin = userRepository.findByRole(UserRole.ADMIN);
        if (existingAdmin == null) {
            User user = new User();
            user.setName("Admin");
            user.setEmail("admin@gmail.com");
            user.setPassword("admin");
            user.setRole(UserRole.ADMIN);

            userRepository.save(user);
        }
    }

    // Check if a user exists by email

    public Boolean hasUserWithEmail(String email) {
        return userRepository.findFirstByEmail(email) != null;
    }

    // Create a normal user
    @Override
    public User createUser(User user) {
        user.setRole(UserRole.USER);
        return userRepository.save(user);
    }

    // Find user by email and password
    @Override
    public User findUserByEmailAndPassword(String email, String password) {
        User user = userRepository.findFirstByEmail(email);
        if (user != null && user.getPassword().equals(password)) {
            return user;
        }
        return null;
    }
}
