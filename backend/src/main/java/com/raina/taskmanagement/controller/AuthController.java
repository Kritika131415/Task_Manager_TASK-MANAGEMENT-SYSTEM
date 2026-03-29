package com.raina.taskmanagement.controller;

import com.raina.taskmanagement.dto.LoginRequest;
import com.raina.taskmanagement.dto.RegisterRequest;
import com.raina.taskmanagement.entity.User;
import com.raina.taskmanagement.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")                           //4173 frontent docker
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4173"})
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        // Save user and get back the persisted entity
        User savedUser = authService.registerUser(request);

        // Generate token for the new user
        String token = authService.generateToken(savedUser);

        // Return both token and user info (so you can confirm in DB)
        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", savedUser
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String token = authService.login(request);
        return ResponseEntity.ok(Map.of("token", token));
    }
}
