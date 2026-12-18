package com.example.backend.dto;

import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class RegisterRequest {

    @NotBlank(message = "Please Enter Email")
    @Email(message = "Please Enter valid email")
    private String email;

    @NotBlank(message = "Please enter username")
    @Size(min = 3,max = 30, message = "Username should be between 3 and 30 characters")
    private String username;

    @NotBlank(message = "Please enter a password")
    @Size(min = 3, message = "password should be above 8 characters")
    private String password;

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
