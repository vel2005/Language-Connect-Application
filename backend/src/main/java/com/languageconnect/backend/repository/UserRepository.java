package com.languageconnect.backend.repository;
import com.languageconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;
public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);
    List<User> findByUsernameContainingIgnoreCase(
        String username
);

    List<User> findByNameContainingIgnoreCase(String name);

    List<User> findByNativeLanguageContainingIgnoreCase(String nativeLanguage);

    List<User> findByLearningLanguageContainingIgnoreCase(String learningLanguage);
}