package com.example.SpringApp.Repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.SpringApp.Model.Users;

public interface Repo extends JpaRepository<Users, Object> {
    Users findByemail(String e);

}
