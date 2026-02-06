package com.marketing.marketing_service.security;
//
//import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.SignatureAlgorithm;
//import io.jsonwebtoken.security.Keys;
//import org.springframework.stereotype.Component;
//
//import java.nio.charset.StandardCharsets;
//import java.util.Date;
//
//@Component
//public class JwtUtil {
//
//    // ✅ 32+ chars (VERY IMPORTANT)
//    private static final String SECRET =
//            "my_super_secret_key_for_jwt_signing_123456";
//
//    public String generateToken(String username) {
//        return Jwts.builder()
//                .setSubject(username)
//                .setIssuedAt(new Date())
//                .setExpiration(new Date(System.currentTimeMillis() + 86400000))
//                .signWith(
//                        Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8)),
//                        SignatureAlgorithm.HS256
//                )
//                .compact();
//    }
//
//    public String extractUsername(String token) {
//        return Jwts.parserBuilder()
//                .setSigningKey(
//                        Keys.hmacShaKeyFor(SECRET.getBytes(StandardCharsets.UTF_8))
//                )
//                .build()
//                .parseClaimsJws(token)
//                .getBody()
//                .getSubject();
//    }
//}
