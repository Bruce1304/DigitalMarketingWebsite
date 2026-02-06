package com.marketing.marketing_service.controller;

import com.marketing.marketing_service.model.Admin;
import com.marketing.marketing_service.model.User;
import com.marketing.marketing_service.repository.AdminRepository;
import com.marketing.marketing_service.repository.UserRepository;
//import com.marketing.marketing_service.security.JwtUtil;
import com.marketing.marketing_service.service.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private AdminRepository adminRepo;

//    @Autowired
//    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;


    @Autowired
    private BCryptPasswordEncoder passwordEncoder;


    @PostMapping("/admin/login")
    public String adminLogin(@RequestBody Admin admin) {

        System.out.println("REQ Admin: " + admin.getUsername());
        System.out.println("REQ PASS: " + admin.getPassword());

        Admin dbAdmin = adminRepo.findByUsername(admin.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username"));

        System.out.println("RAW PASS: " + admin.getPassword());
        System.out.println("DB PASS: " + dbAdmin.getPassword());
        // ✅ CORRECT password check
        if (!passwordEncoder.matches(admin.getPassword(), dbAdmin.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // ✅ Generate JWT
//        return jwtUtil.generateToken(dbAdmin.getUsername());
        return "ADMIN_LOGIN_SUCCESS";

    }


    @PostMapping("/login")
    public String login(@RequestBody User user) {

        System.out.println("REQ USER: " + user.getEmail());

        User dbUser = (User) userRepository.findByEmail(user.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email"));


        System.out.println("RAW PASS: " + user.getPassword());
        System.out.println("DB PASS: " + dbUser.getPassword());
        // ✅ CORRECT password check
        if (!passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // ✅ Generate JWT
//        return jwtUtil.generateToken(dbUser.getEmail());
        return "LOGIN_SUCCESS";

    }


    @Transactional
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {

        // 🔍 TEMP logs (keep for now)
        System.out.println("SIGNUP USER = " + user.getUsername());
        System.out.println("SIGNUP EMAIL = " + user.getEmail());
        System.out.println("SIGNUP PHONE = " + user.getPhone());

        // 1️⃣ check username
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        // 2️⃣ check email
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // 3️⃣ encrypt password
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        // 4️⃣ default role
        user.setRole("USER");

        System.out.println("Signup hit: " + user.getEmail());
        userRepository.save(user);

        return "USER_CREATED";
    }

}
