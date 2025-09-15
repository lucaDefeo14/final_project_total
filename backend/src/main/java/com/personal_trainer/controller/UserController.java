package com.personal_trainer.controller;

import com.personal_trainer.dto.UserDto;
import com.personal_trainer.entity.User;
import com.personal_trainer.mapper.UserMapper;
import com.personal_trainer.repository.TrainingRepository;
import com.personal_trainer.repository.UserRepository;
import com.personal_trainer.service.MyDetailsService;
import com.personal_trainer.service.PaymentService;
import com.personal_trainer.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin("*")
public class UserController {

    private final UserService userService;
    private final PaymentService paymentService;
    private final TrainingRepository trainingRepository;
    private final UserRepository userRepository;
    private final MyDetailsService myDetailsService;


    public UserController(UserService userService, PaymentService paymentService, TrainingRepository trainingRepository, UserRepository userRepository, MyDetailsService myDetailsService) {
        this.userService = userService;
        this.paymentService = paymentService;
        this.trainingRepository = trainingRepository;
        this.userRepository = userRepository;
        this.myDetailsService = myDetailsService;
    }

    // Consenti a Admin e Client di aggiungere utenti
    @PreAuthorize("hasAnyRole('ADMIN', 'CLIENT')")
    @PostMapping("/addUser")
    public ResponseEntity<UserDto> createUser(@RequestBody UserDto userDto) {
        UserDto createdUser = userService.addUser(userDto);
        return ResponseEntity.ok(createdUser);
    }

    // Endpoint pubblico per la registrazione (nessuna autenticazione richiesta)

    @PostMapping("/register")
    public ResponseEntity<UserDto> registerUser(@RequestBody UserDto userDto) {
        UserDto registeredUser = userService.addUser(userDto);
        return ResponseEntity.ok(registeredUser);
    }

    @PreAuthorize("hasAnyRole('ADMIN','CLIENT','TRAINER')")
    @GetMapping("/userList")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        List<UserDto> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    // Admin e Client possono leggere i dettagli di un utente specifico
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    @GetMapping("/readUserById/{id}")
    public ResponseEntity<UserDto> getUser(@PathVariable Long id) {
        UserDto user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication) {
        String username = authentication.getName();
        UserDto userDto = userService.getUserByUsername(username);
        return ResponseEntity.ok(userDto);
    }



    // Solo Admin può cancellare utenti
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }

    // Solo Admin può aggiornare utenti
    @PreAuthorize("hasAnyRole('ADMIN', 'TRAINER')")
    @PutMapping("/update/{id}")
    public ResponseEntity<UserDto> updateUser(@PathVariable Long id, @RequestBody UserDto userDto) {
        UserDto updatedUser = userService.updateUser(id, userDto);
        return ResponseEntity.ok(updatedUser);
    }
}
