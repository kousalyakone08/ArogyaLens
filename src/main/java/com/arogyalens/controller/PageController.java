package com.arogyalens.controller;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
@Controller
public class PageController {
 @GetMapping("/dashboard") public String dashboard(){return "dashboard";}
 @GetMapping("/bmi") public String bmi(){return "bmi";}
 @GetMapping("/symptoms") public String symptoms(){return "symptoms";}
 @GetMapping("/reminders") public String reminders(){return "reminders";}
 @GetMapping("/voice") public String voice(){return "voice";}
 @GetMapping("/profile") public String profile(){return "profile";}
 @GetMapping("/emergency") public String emergency(){return "emergency";}
}
