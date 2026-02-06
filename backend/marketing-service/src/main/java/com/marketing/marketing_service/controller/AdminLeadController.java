package com.marketing.marketing_service.controller;

import com.marketing.marketing_service.model.Lead;
import com.marketing.marketing_service.service.LeadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/leads")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminLeadController {

    @Autowired
    private LeadService service;

    @GetMapping
    public List<Lead> getAllLeadsForAdmin() {
        System.out.println("🔥 ADMIN LEADS API HIT");
        return service.getAllLeads();
    }
}
