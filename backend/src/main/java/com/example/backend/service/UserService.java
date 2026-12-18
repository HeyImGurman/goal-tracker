package com.example.backend.service;

import com.example.backend.dto.LoginRequest;
import com.example.backend.dto.RegisterRequest;
import com.example.backend.repository.UserRepository;
import com.example.backend.entity.User;
import org.springframework.security.crypto.password.PasswordEncoder;


public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public void RegisterUser(RegisterRequest request){
        if(userRepository.findByEmail(request.getEmail()).isPresent()){
            throw new RuntimeException("User Already Exists");
        }

        if(userRepository.findByUsername((request.getUsername())).isPresent()){
            throw new RuntimeException("Username already exists");
        }

        String hashedPassword = passwordEncoder.encode(request.getPassword());

        User user = new User();

        user.setEmail(request.getEmail());
        user.setUsername(request.getUsername());
        user.setPasswordHash(request.getPassword());

        userRepository.save(user);
    }

    public User LoginUser(LoginRequest request){
        if(!userRepository.findByEmail(request.getEmail()).isPresent()){
            throw new RuntimeException("User does not exist");
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User does not exist"));

        boolean passwordMatch = passwordEncoder.matches(user.getPasswordHash(), request.getPassword());

        if(!passwordMatch){
            throw new RuntimeException("Password incorrect");
        }

        return user;
    }

}
