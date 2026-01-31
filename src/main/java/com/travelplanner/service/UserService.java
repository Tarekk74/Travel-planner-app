package com.travelplanner.service;

import com.travelplanner.dto.UserRequest;
import com.travelplanner.dto.UserResponse;
import com.travelplanner.entity.Role;
import com.travelplanner.entity.User;
import com.travelplanner.exception.ResourceAlreadyExistsException;
import com.travelplanner.exception.ResourceNotFoundException;
import com.travelplanner.mapper.UserMapper;
import com.travelplanner.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public UserResponse createUser(UserRequest request) {
        log.info("Creating new user with email: {}", request.getEmail());

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResourceAlreadyExistsException(
                    "User already exists with email: " + request.getEmail()
            );
        }

        User user = prepareNewUser(request);
        User savedUser = userRepository.save(user);

        return userMapper.toResponse(savedUser);
    }


    public UserResponse getUserById(Long id) {
        return userMapper.toResponse(findUserByIdOrThrow(id));
    }


    public UserResponse getUserByEmail(String email) {
        return userMapper.toResponse(findUserByEmailOrThrow(email));
    }


    public Page<UserResponse> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(userMapper::toResponse);
    }

    @Transactional
    public UserResponse updateUser(Long id, UserRequest updateRequest) {
        User user = findUserByIdOrThrow(id);
        userMapper.updateEntityFromDto(updateRequest, user);
        return userMapper.toResponse(user);
    }

    @Transactional
    public void deleteUser(Long id) {
        User user = findUserByIdOrThrow(id);
        userRepository.delete(user);
    }

    private User prepareNewUser(UserRequest request) {
        User user = userMapper.toEntity(request);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.ROLE_USER);
        return user;
    }

    private User findUserByIdOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with ID: " + id)
                );
    }

    private User findUserByEmailOrThrow(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with email: " + email)
                );
    }
}

