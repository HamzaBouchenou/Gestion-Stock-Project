package com.spring.project_GestionStock.controller;


import com.spring.project_GestionStock.dto.auth.AuthResponse;
import com.spring.project_GestionStock.dto.auth.ForgotPasswordRequest;
import com.spring.project_GestionStock.dto.auth.LoginRequest;
import com.spring.project_GestionStock.dto.auth.RegisterRequest;
import com.spring.project_GestionStock.enums.UserRole;
import com.spring.project_GestionStock.enums.UserStatus;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.repository.UserRepository;
import com.spring.project_GestionStock.security.CustomUserDetails;
import com.spring.project_GestionStock.security.CustomUserDetailsService;
import com.spring.project_GestionStock.security.JwtUtil;
import org.jspecify.annotations.NullMarked;
import org.jspecify.annotations.Nullable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          CustomUserDetailsService userDetailsService,
                          JwtUtil jwtUtil,
                          PasswordEncoder passwordEncoder,
                          UserRepository userRepository) {
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
    }

    // ================= Register a new user =================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {

        if (userRepository.existsByUsername(req.getUsername()) ||
                userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.badRequest().body("Username or email already exists");
        }

        User user = new User();
        user.setUsername(req.getUsername());
        user.setEmail(req.getEmail());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole(UserRole.MANAGER);
        user.setStatus(UserStatus.PENDING);

        userRepository.save(user);
        return ResponseEntity.ok("Registration successful. Await admin approval");
    }

    // ================= Login and get JWT =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        try {
            // 1️⃣ Authenticate username/email + password
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsernameOrEmail(),
                            request.getPassword()
                    )
            );

            // 2️⃣ Authentication OK → get user
            SecurityContextHolder.getContext().setAuthentication(authentication);
            CustomUserDetails customUserDetails =
                    (CustomUserDetails) authentication.getPrincipal();

            User user = customUserDetails.getUser();

            // 3️⃣ Status checks
            if (user.getRole() == UserRole.MANAGER) {
                if (user.getStatus() == UserStatus.PENDING) {
                    return ResponseEntity.status(HttpStatus.FORBIDDEN)
                            .body(Map.of("message", "Your account is awaiting admin approval"));
                }

                if (user.getStatus() == UserStatus.REJECTED) {
                    return ResponseEntity.status(HttpStatus.FORBIDDEN)
                            .body(Map.of("message", "You got rejected by admin"));
                }
            }

            // 4️⃣ Generate JWT
            String jwt = jwtUtil.generateToken(customUserDetails);

            return ResponseEntity.ok(new AuthResponse(jwt, customUserDetails.getRole(),customUserDetails.getUsername()));

        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Provided login credentials are incorrect"));
        }
    }

    // ================= Forgot password (simple reset by email) =================
    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ForgotPasswordRequest request) {
        return userRepository.findByEmail(request.getEmail())
                .map(user -> {
                    if (request.getNewPassword() == null || request.getNewPassword().isBlank()) {
                        return ResponseEntity.badRequest()
                                .body(Map.of("message", "New password must not be empty"));
                    }
                    user.setPassword(passwordEncoder.encode(request.getNewPassword()));
                    userRepository.save(user);
                    return ResponseEntity.ok(Map.of("message", "Password updated successfully"));
                })
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "No user found with this email")));
    }

}