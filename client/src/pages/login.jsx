import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/Login.css";

export default function Login() {

    const { handlelogin } = useAuth();

    const navigate = useNavigate();

    const [email,setEmail]=useState("");

    const [password,setPassword]=useState("");

    const handleLogin=async()=>{

        try{

            const res=await api.post("/auth/login",{

                email,
                password

            });

            handlelogin(res.data.token);

navigate("/home");

        }

        catch(err){

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return(

        <div className="login-page">

            <div className="login-card">

                <h1 className="login-logo">

                    📸 Instagram

                </h1>

                <p className="login-subtitle">

                    Welcome Back 👋

                </p>

                <input

                    className="login-input"

                    placeholder="Email"

                    value={email}

                    onChange={(e)=>setEmail(e.target.value)}

                />

                <input

                    className="login-input"

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e)=>setPassword(e.target.value)}

                />

                <button

                    className="login-btn"

                    onClick={handleLogin}

                >

                    Login

                </button>

                <p className="register-text">

                    Don't have an account?

                    <br/>

                    Register (Coming Soon)

                </p>

            </div>

        </div>

    );

}