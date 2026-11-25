package com.nazir20.user_service.service;

import com.nazir20.user_service.dto.UserDTO;
import com.nazir20.user_service.entity.User;
import com.nazir20.user_service.mapper.UserMapper;
import com.nazir20.user_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public List<UserDTO> getAllUsers() {
        List<User> users = userRepository.findAll();
        return users.stream()
                .map(UserMapper.INSTANCE::mapUserToUserDTO)
                .collect(Collectors.toList());
    }

    public UserDTO addUser(UserDTO userDTO) {
        User savedUser = userRepository.save(UserMapper.INSTANCE.mapUserDTOToUser(userDTO));
        return UserMapper.INSTANCE.mapUserToUserDTO(savedUser);
    }

    public ResponseEntity<UserDTO> getUserById(Long userId) {
        Optional<User> fetchedUser =  userRepository.findById(userId);
        return fetchedUser
                .map(r -> new ResponseEntity<>(UserMapper.INSTANCE.mapUserToUserDTO(r), HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }
}
