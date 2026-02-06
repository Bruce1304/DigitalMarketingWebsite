package com.marketing.marketing_service.service;

import com.marketing.marketing_service.model.Lead;
import com.marketing.marketing_service.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class LeadService {

    @Autowired
    private LeadRepository repository;

    public Lead saveLead(Lead lead) {
        lead.setCreatedAt(LocalDateTime.now());
        return repository.save(lead);
    }

    public List<Lead> getAllLeads() {
        return repository.findAll();
    }
}
