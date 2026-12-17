package com.arogyalens.service;
import com.arogyalens.model.User;
import com.arogyalens.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
@Service
public class UserService {
 private final UserRepository users; private final PasswordEncoder encoder;
 public UserService(UserRepository users,PasswordEncoder encoder){this.users=users;this.encoder=encoder;}
 public void register(User user){
  if(users.existsByEmail(user.getEmail())) throw new IllegalArgumentException("This email is already registered.");
  user.setPassword(encoder.encode(user.getPassword())); users.save(user);
 }
}
