import { useState } from "react"//Store and update the values in that hook function
import axios from "axios"//Sends the data from the backend
import { useNavigate } from "react-router-dom"

function Update()
{
    const [npsw,setnewpsw]=useState("");
    const nav=useNavigate();
    const [form,setform]=useState(//fro starting value ra nect value change value raa.
        {
            email:"",
            psw:""
        }
    )
    const Change = (e) =>//Arrow function 
    {
        setform({...form,[e.target.name]:e.target.value})
    }
    const Submit = async(e) =>//ASYNC method is wait untill the user enter the value in that form
    {
        e.preventDefault();//Stops the page from reloading store the content of e info can deleted in that
       const res=await axios.put(`http://localhost:1234/api/crud/update/${npsw}`,form)//Send to the backend server springboot
        console.log(res);
        console.log(res.data)
        alert(res.data)
        nav("/adm")
    }
    return(
        <>
        <h2>Welcome toupdate page</h2>
        <p>Email:{form.email}</p>
        <p>Password:{form.psw}</p>
        <p>Password:{npsw}</p>
        {/* This is the variales are stored into the {} brackets */}
        <form onSubmit={Submit}>
            <input onChange={Change} type="email" name="email" placeholder="Enter the email"/>
            <br />
            <input onChange={Change} type="password" name="psw" placeholder="Enter the psw"/>
            <br />
            <input onChange={(e)=>{setnewpsw(e.target.value)}} type="password" name="newpsw" placeholder="Enter the newpsw"/>
            <br />
            <button type="Submit">Update</button>
        </form>
        </>
    )
}
export default Update