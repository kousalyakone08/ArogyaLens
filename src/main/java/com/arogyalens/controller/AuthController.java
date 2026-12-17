package com.arogyalens.controller;
import com.arogyalens.model.User;
import com.arogyalens.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
@Controller
public class AuthController {
 private final UserService service;
 public AuthController(UserService service){this.service=service;}
 @GetMapping("/") public String login(){return "login";}
 @GetMapping("/register") public String registerPage(){return "register";}
 @PostMapping("/register") public String register(@ModelAttribute User user,Model model){
  try{service.register(user);return "redirect:/?registered";}
  catch(IllegalArgumentException e){model.addAttribute("error",e.getMessage());return "register";}
 }
}
