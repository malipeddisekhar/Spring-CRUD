package com.example.SpringApp.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.SpringApp.Model.Users;
import com.example.SpringApp.Repo.Repo;





@RestController//delete and update the values in this controller
@RequestMapping("/api/crud")
@CrossOrigin(origins = "http://localhost:5173")


public class Crud {
   @Autowired
   Repo ur;
    
    @PutMapping("/update/{x}")
    public String putM1(@PathVariable String x,@RequestBody Users u) 
    {
        Users ex=ur.findByemail(u.getemail());
        if(ex!=null && ex.getpsw().equals(u.getpsw()))
        {
            ex.setpsw(x);
            ur.save(ex);
            return "Update";
        }
       return "invalid username or password";
    }
    @DeleteMapping("/delete")
    public String delm1(@RequestBody Users u)
    {
        Users ex=ur.findByemail(u.getemail());
        if(ex!=null && ex.getpsw().equals(u.getpsw()))
        {
            ur.delete(ex);
            return "Deleted Successfully!";
        }
        return "Invalid credentials";
    }

    @GetMapping("/vall")
    List<Users> getv1() 
    {
      List<Users> data=ur.findAll();
      return data;
       
    }
    
}
 