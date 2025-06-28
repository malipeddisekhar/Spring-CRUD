package com.example.SpringApp.Model;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Users {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    int id;

    String uname;
    String email;
    String psw;

    public void setuname(String n)
    {
        this.uname=n;
    }
    public void setemail(String e)
    {
        this.email=e;
    }
    public void setpsw(String p)
    {
        this.psw=p;
    }
    public String getuname()
    {
        return this.uname;
    }
    public String getemail()
    {
        return this.email;
    }
    public String getpsw()
    {
        return this.psw;
    }

   

}
