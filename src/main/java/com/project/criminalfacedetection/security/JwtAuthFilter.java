package com.project.criminalfacedetection.security;

import com.project.criminalfacedetection.model.User;
import com.project.criminalfacedetection.repository.UserRepository;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        // 🔍 Read Authorization header
        String authHeader = request.getHeader("Authorization");

        // 🔐 Check Bearer token
        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);
            String username = jwtUtil.extractUsername(token);

            // ✅ Authenticate only once per request
            if (username != null &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {

                // 🔍 Load user from DB
                User user = userRepository.findByUsername(username);

                if (user != null && jwtUtil.validateToken(token, username)) {

                    // ✅ IMPORTANT: ROLE_ prefix is REQUIRED
                    SimpleGrantedAuthority authority =
                            new SimpleGrantedAuthority("ROLE_" + user.getRole().name());

                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    user.getUsername(),
                                    null,
                                    List.of(authority)
                            );

                    authToken.setDetails(
                            new WebAuthenticationDetailsSource().buildDetails(request)
                    );

                    // 🔐 Set authentication context
                    SecurityContextHolder.getContext().setAuthentication(authToken);

                    // 🔎 DEBUG LOG (KEEP TEMPORARILY)
                    System.out.println("✅ JWT AUTH SUCCESS");
                    System.out.println("User: " + username);
                    System.out.println("Authorities: " + authToken.getAuthorities());
                }
            }
        }

        // ➡ Continue filter chain
        filterChain.doFilter(request, response);
    }
}
