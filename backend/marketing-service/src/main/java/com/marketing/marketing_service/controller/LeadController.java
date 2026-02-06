package com.marketing.marketing_service.controller;

import com.marketing.marketing_service.model.Lead;
import com.marketing.marketing_service.service.LeadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
@CrossOrigin(origins = "http://localhost:3000")
public class LeadController {

    @Autowired
    private LeadService service;

    @PostMapping
    public Lead createLead(@RequestBody Lead lead) {

        System.out.println("RECEIVED LEAD: " + lead);
        return service.saveLead(lead);
    }



    @GetMapping
    public List<Lead> getLeads() {
        return service.getAllLeads();
    }



}
