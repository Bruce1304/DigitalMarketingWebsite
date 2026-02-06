package com.marketing.marketing_service.service;

import com.marketing.marketing_service.model.User;
import com.marketing.marketing_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repository;

    public User register(User user){

        repository.findByEmail(user.getEmail())
                .ifPresent(u -> {
                    throw new RuntimeException("Email already exists");
                });

        user.setRole("USER");
        return repository.save(user);
    }

}
