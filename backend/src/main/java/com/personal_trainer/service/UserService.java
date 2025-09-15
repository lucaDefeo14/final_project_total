package com.personal_trainer.service;

import com.personal_trainer.dto.UserDto;
import com.personal_trainer.entity.User;
import com.personal_trainer.enums.Role;
import com.personal_trainer.mapper.UserMapper;
import com.personal_trainer.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Stream;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, UserMapper userMapper, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    public UserDto addUser(UserDto userDto) {
        User user = UserMapper.maptoUser(userDto);
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        User saved = userRepository.save(user);

        return UserMapper.maptoUserDto(saved);
    }

    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserMapper::maptoUserDto)
                .toList();
    }

    public UserDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utente non trovato"));
        return UserMapper.maptoUserDto(user);
    }

    public void deleteUserById(Long id) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utente non trovato"));
        userRepository.deleteById(existingUser.getId());
    }


    public UserDto updateUser(Long id, UserDto userDto) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Utente inesistente: " + id));

        if (userDto.getUsername() != null) {
            existingUser.setUsername(userDto.getUsername());
        }
        if (userDto.getEmail() != null) {
            existingUser.setEmail(userDto.getEmail());
        }
        if (userDto.getCellNumber() != null) {
            existingUser.setCellNumber(userDto.getCellNumber());
        }
        if (userDto.getPassword() != null) {
            existingUser.setPassword(passwordEncoder.encode(userDto.getPassword()));
        }
        if (userDto.getRole() != null) {
            if (Stream.of(Role.ADMIN, Role.CLIENT)
                    .anyMatch(role -> role == userDto.getRole())) {
                existingUser.setRole(userDto.getRole());
            } else {
                throw new RuntimeException("Role non trovato");
            }
        }

        User updatedUser = userRepository.save(existingUser);
        return UserMapper.maptoUserDto(updatedUser);
    }

    public UserDto getUserByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Utente non trovato"));
        return UserMapper.maptoUserDto(user);
    }
}
