import { useState } from "react"//Store and update the values in that hook function
import axios from "axios"//Sends the data from the backend
import { useNavigate } from "react-router-dom"
import '../css/Update.css';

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
        <div className="update-page">
            <div className="update-container">
                <h2>Welcome to Update Page</h2>
                <form onSubmit={Submit} autoComplete="off">
                    <input onChange={Change} type="email" name="email" placeholder="Enter the email" autoComplete="new-email" required />
                    <br />
                    <input onChange={Change} type="password" name="psw" placeholder="Enter the password" autoComplete="new-password" minLength="6" required />
                    <br />
                    <input onChange={(e)=>{setnewpsw(e.target.value)}} type="password" name="newpsw" placeholder="Enter the new password" autoComplete="new-password" minLength="6" required />
                    <br />
                    <button type="Submit">Update</button>
                </form>
            </div>
        </div>
    )
}
export default Update