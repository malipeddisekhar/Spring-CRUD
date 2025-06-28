package com.example.SpringApp.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringApp.Model.Users;
import com.example.SpringApp.Repo.Repo;

@RestController
@CrossOrigin(origins = "http://localhost:5173")//these 2 are works like backend gates to the enter code
public class UserController {

    @Autowired
    Repo ur;

    @PostMapping("/register")//post the data from the front end 
    public String postM1(@RequestBody Users u) {
        Users ex = ur.findByemail(u.getemail());
        if (ex != null) {
            return "Email already Exists";
        }
        ur.save(u); // Assuming 'Repo' extends JpaRepository<Users, Long>
        return "User Registered Successfully";
    }

    @PostMapping("/login")
    public String login(@RequestBody Users u) {
        // System.out.println(u.getemail());
        // System.out.println(u.getpsw());
        Users existing = ur.findByemail(u.getemail());
        if (existing != null && existing.getpsw().equals(u.getpsw())) {
            return "Login Success";
        } else {
            return "Invalid Credentials";
        }
    }

}
