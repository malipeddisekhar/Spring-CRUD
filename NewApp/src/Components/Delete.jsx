import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import '../css/Delete.css';

function Delete()
{
    const nav=useNavigate();//Its redirect to the another page in that program

    const [form,setform]=useState(
            {
                email:"",
                psw:""
            }
        )
     const Change = (e) =>//Arrow function 
    {
        setform({...form,[e.target.name]:e.target.value})
    }
     const Sub = async(e) =>
    {
        e.preventDefault();//Stops the page from reloading  
       const res=await axios.delete('http://localhost:1234/api/crud/delete',{data:form})
        console.log(res);
        console.log(res.data)                                                                                                                                                                                                                                                                                                                                                                                     
        alert(res.data)
        nav("/")
    }
//     const Sub = async (e) => {
//     e.preventDefault(); // Stops the page from reloading

//     try {
//         const res = await axios.post('http://localhost:1234/login', form);
//         console.log(res.data); // log backend response
//         alert(res.data);       // show response message

//         // 👇 Check with ternary (short if-else)
//         res.data === "Login Success" ? nav("/adm") : null;

//     } catch (err) {
//         console.error("Server error:", err);
//         alert("Server error! Please try again later.");
//     }
// } 
    return(
        <div className="delete-page">
            <div className="delete-container">
                <h3>Welcome to Delete Page</h3>
                <form onSubmit={Sub} autoComplete="off">
                    <input onChange={Change} type="email" name="email" placeholder="Enter the email" autoComplete="new-email" required />
                    <br />
                    <input onChange={Change} type="password" name="psw" placeholder="Enter the password" autoComplete="new-password" minLength="6" required />
                    <br />
                    <button type="Submit">Delete</button>
                </form>
            </div>
        </div>
    )
}
export default Delete