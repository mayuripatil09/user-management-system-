
package com.irra.user_management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.irra.user_management.entity.User;
import com.irra.user_management.exception.DuplicateEmailException;
import com.irra.user_management.exception.DuplicatePhoneNumberException;
import com.irra.user_management.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Constructor Injection
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Create User
  
public User addUser(User user) {

    // Check duplicate email
    if (userRepository.existsByEmail(user.getEmail())) {
        throw new DuplicateEmailException(
            "Email already exists. Please use a different email address."
        );
    }

    // Check duplicate phone number
    if (userRepository.existsByPhoneNumber(user.getPhoneNumber())) {
        throw new DuplicatePhoneNumberException(
            "Mobile number already exists. Please use a different number."
        );
    }

    return userRepository.save(user);
}

    // Get All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get User By ID
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found with ID: " + id));
    }

    // Update User
    public User updateUser(Long id, User user) {

        User existingUser = getUserById(id);

        existingUser.setName(user.getName());
        existingUser.setEmail(user.getEmail());
        existingUser.setPhoneNumber(user.getPhoneNumber());

        return userRepository.save(existingUser);
    }

    // Delete User
    public void deleteUser(Long id) {
        User existingUser = getUserById(id);
        userRepository.delete(existingUser);
    }
}
