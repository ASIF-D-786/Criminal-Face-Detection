package com.project.criminalfacedetection.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
                // ❌ CSRF OFF (JWT)
                .csrf(csrf -> csrf.disable())

                // ❌ STATELESS
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )

                // 🔐 AUTH RULES
                .authorizeHttpRequests(auth -> auth

                        // AUTH
                        .requestMatchers("/api/auth/**").permitAll()

                        // FACE AI (Flask)
                        .requestMatchers("/api/face/**").permitAll()

                        // COMPLAINTS
                        .requestMatchers(
                                HttpMethod.POST,
                                "/api/complaints/**"
                        ).hasAnyRole("USER", "OFFICER")

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/complaints/my"
                        ).hasAnyRole("USER", "OFFICER")

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/complaints"
                        ).hasRole("OFFICER")

                        // CRIMINALS
                        .requestMatchers("/api/criminals/**").hasRole("OFFICER")

                        // EVERYTHING ELSE
                        .anyRequest().authenticated()
                )

                // 🔐 JWT FILTER
                .addFilterBefore(
                        jwtAuthFilter,
                        UsernamePasswordAuthenticationFilter.class
                )

                // ❌ Disable defaults
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable());

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
