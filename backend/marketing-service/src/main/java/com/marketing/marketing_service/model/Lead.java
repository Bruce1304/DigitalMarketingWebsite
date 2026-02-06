package com.marketing.marketing_service.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "leads")
public class Lead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String phone;

    @Column(length = 1000)
    private String message;

    @Column(name = "business_name")
    private String businessName;

    @Column(name = "service_interested")
    private String serviceInterested;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

}
