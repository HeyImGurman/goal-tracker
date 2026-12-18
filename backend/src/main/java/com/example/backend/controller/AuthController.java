package com.example.backend.controller;

import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;


@RestController
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService){
        this.userService= userService;
    }

    @PostMapping("/register")
    public ResponseEntity<String> Register(@Valid @RequestBody RegisterRequest request){
        userService.registerUser(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@Valid @RequestBody LoginRequest request){
        userService.loginUser(request);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body("User loginned successfully");
    }
}
