import { useState } from "react";
import "./signup.css"

const SignupForm = () => {

    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [gender, setGender] = useState("none");

    const validateSignup = (
        fname !== "",
        email !== "",
        password !== ""
    )
    
    const clearForm = () => {
        return(
            setFname(""),
            setLname(""),
            setEmail(""),
            setPassword(""),
            setGender("")
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        clearForm();
    }

    const click = () => {
        alert("Account Created")
    }

    const PasswordAlert = () => {
        return(
            <div>
                Password should be at least 8 character
            </div>
        )
    }

    return(
         <form onSubmit={handleSubmit}>
            <h1>
                Signup Form
            </h1>
            <div className="input">
            <label>First Name <sub>*</sub>
                <input type="text" value={fname} onChange={e => setFname(e.target.value)}></input>
            </label>
            </div>
            <div className="input">
            <label> Last Name
                <input value={lname} onChange={e => setLname(e.target.value)}></input>
            </label>        
            </div>
            <div className="input">
            <label>E-mail <sub>*</sub>
                <input value={email} onChange={e => setEmail(e.target.value)}></input>
            </label>
            </div>
            <div className="input">
            <label> Password <sub>*</sub>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)}></input>
                {(password.length <= 8 && password.length>0) && <PasswordAlert/> }
            </label>
            </div>
           
            <div className="input">
            <label> Gender
                <select value={gender} onChange={e => setGender(e.target.value)}>
                    <option value="female" >Female</option>
                    <option value="male">Male</option>
                    <option value="nonbinary">Non-Binary</option>
                    <option value="none">Prefer not to say</option>
                 </select>
            </label>
            </div>

            <div>
            <button disabled={!validateSignup} onClick={click}>Create Account</button>
            </div>


        </form>
    )

}

export default SignupForm;