package com.raina.taskmanagement;

import com.raina.taskmanagement.entity.Role;
import com.raina.taskmanagement.entity.User;
import com.raina.taskmanagement.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class TaskmanagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(TaskmanagementApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByEmail("Kritika1@gmail.com").isEmpty()) {
                User admin = new User();
                admin.setName("kritika");
                admin.setEmail("Kritika1@gmail.com");
                admin.setPasswordHash(passwordEncoder.encode("Kritika123"));
                admin.setRole(Role.ADMIN);
                userRepository.save(admin);
                System.out.println(" ADMIN USER CREATED SUCCESSFULLY ");
                System.out.println("Email    : Kritika1@gmail.com");
                System.out.println("Password : Kritika123");
                System.out.println("Use this to login!");
            } else {
                System.out.println(" Admin user already exists.");
            }
        };
    }
}