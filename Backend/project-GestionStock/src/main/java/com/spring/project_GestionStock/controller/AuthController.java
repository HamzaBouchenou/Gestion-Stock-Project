package com.spring.project_GestionStock.controller;


import com.spring.project_GestionStock.dto.auth.AuthResponse;
import com.spring.project_GestionStock.dto.auth.LoginRequest;
import com.spring.project_GestionStock.dto.auth.RegisterRequest;
import com.spring.project_GestionStock.enums.UserRole;
import com.spring.project_GestionStock.model.User;
import com.spring.project_GestionStock.repository.UserRepository;
import com.spring.project_GestionStock.security.CustomUserDetails;
import com.spring.project_GestionStock.security.CustomUserDetailsService;
import com.spring.project_GestionStock.security.JwtUtil;
import org.jspecify.annotations.NullMarked;
import org.jspecify.annotations.Nullable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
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
        user.setRole(req.getRole() != null ?
                UserRole.valueOf(req.getRole()) :
                UserRole.MANAGER);

        userRepository.save(user);
        return ResponseEntity.ok("User registered successfully: ");
    }

    // ================= Login and get JWT =================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        UserDetails userDetails = userDetailsService.loadUserByUsernameOrEmail(request.getUsernameOrEmail());
        // Authenticate user
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        userDetails.getUsername(),
                        request.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        CustomUserDetails customUserDetails = (CustomUserDetails) authentication.getPrincipal();

        // Generate JWT token and role
        String jwt = jwtUtil.generateToken(customUserDetails);



        // Return JWT and role
        return ResponseEntity.ok(new AuthResponse(jwt,customUserDetails.getRole()));
    }
}