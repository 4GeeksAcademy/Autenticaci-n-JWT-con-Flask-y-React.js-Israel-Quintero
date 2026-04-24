import React, { useEffect, useState } from "react"
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { login } from "../services/backendServices.js";
import { Link, useNavigate } from "react-router-dom";
import { WelcomeModal } from "../components/WelcomeModal.jsx";
import { jwtDecode } from "jwt-decode";


export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const navigate = useNavigate()
	const [showWelcomeModal, setShowWelcomeModal] = useState(false)
	const [loading, setLoading] = useState(false)
	const [error, SetError] = useState("")
	const [showPassword, setShowPassword] = useState(false);
	
	const [user, setUser] = useState({
		email: "",
		password: ""
	})


	const handleChange = (e) => {
		setUser({
			...user,
			[e.target.name]: e.target.value

		})
	}


	const handleSubmit = async (e) => {
		e.preventDefault();
		SetError("");

		if (!user.email || !user.password) {
			alert("Please complete the missing fields");
			return;
		}

		setLoading(true);

		const response = await login(user);
		 console.log(response);
		 console.log("TOKEN:", response.token)
		 
		if (!response) return null 
		else
		dispatch({
			type: "set_auth",
			payload: {
				token: response.token,
				user: response.user

			}
			
		}
	);
console.log("STORE USER:", response.user);
		const hasUserName = response.user?.username;

		if (!hasUserName) {
			setShowWelcomeModal(true);
			setLoading(false);
			return;
		}

		navigate("/profile");
	};

	console.log(user)

	useEffect(() => {

	}, [])

	
	return (
		<div className="text-center bg-black text-white ">
			{showWelcomeModal && (
				<WelcomeModal
					show={showWelcomeModal} onClose={() => setShowWelcomeModal(false)}
				/>
			)}

			<h1 className="mb-1 py-3">Login</h1>
			<form className="w-50 mx-auto" onSubmit={handleSubmit}>
				<div className=" mb-3">
					<label htmlFor="email" className="form-label" >Email</label>
					<input type="email" name="email" placeholder="Please enter your email" className="form-control" value={user.email} onChange={handleChange} />
				</div>

				<div className="mb-3 position-relative">
    <label htmlFor="password" className="form-label">Password</label>
    <input 
        type={showPassword ? "text" : "password"} 
        name="password" 
        placeholder="Please enter your password" 
        className="form-control pe-5" 
        value={user.password} 
        onChange={handleChange} 
    />
    <i 
        className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
        onClick={() => setShowPassword(!showPassword)} 
        style={{
            position: "absolute",
            right: "10px",
            bottom: "10px",
            cursor: "pointer",
            color: "rgb(0, 0, 0)"
        }}
    />
</div>
				<button type="submit" className="btn btn-primary w-100">Login</button>
				<p className="mt-3">If you do not have an account then, Register <Link className="text-white" onClick={() => navigate("/register")} >here</Link></p>
			</form>
		</div>
	);
}; 