package com.arogyalens.config;
import com.arogyalens.service.CustomUserDetailsService;
import org.springframework.context.annotation.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
@Configuration
public class SecurityConfig {
 @Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder();}
 @Bean SecurityFilterChain securityFilterChain(HttpSecurity http,CustomUserDetailsService uds)throws Exception{
  http.userDetailsService(uds)
   .authorizeHttpRequests(a->a.requestMatchers("/","/register","/css/**","/js/**","/images/**").permitAll().anyRequest().authenticated())
   .formLogin(f->f.loginPage("/").loginProcessingUrl("/login").usernameParameter("email").passwordParameter("password").defaultSuccessUrl("/dashboard",true).failureUrl("/?error").permitAll())
   .logout(l->l.logoutSuccessUrl("/").permitAll());
  return http.build();
 }
}
