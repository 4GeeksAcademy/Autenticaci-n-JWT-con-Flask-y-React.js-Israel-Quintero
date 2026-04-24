import React, { useEffect, useState } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { register } from "../services/backendServices.js";
import { Link, useNavigate } from "react-router-dom";

export const Register = () => {

	const { store, dispatch } = useGlobalReducer()
	const navigate = useNavigate()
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


	const handleSubmit = (e) => {
		e.preventDefault()
		if (!user.email || !user.password) {
			alert("Please complete the missing fields")
			return
		}
		register(user)
		alert("Your account has been successfully created")
		navigate("/")
	}


	console.log(user)

	const loadMessage = async () => {
		try {
			const backendUrl = import.meta.env.VITE_BACKEND_URL

			if (!backendUrl) throw new Error("VITE_BACKEND_URL is not defined in .env file")

			const response = await fetch(backendUrl + "/api/hello")
			const data = await response.json()

			if (response.ok) dispatch({ type: "set_hello", payload: data.message })

			return data

		} catch (error) {
			if (error.message) throw new Error(
				`Could not fetch the message from the backend.
				Please check if the backend is running and the backend port is public.`
			);
		}

	}

	useEffect(() => {

	}, [])

	return (
		<div className="text-center bg-black text-white">
			<h1 className="mb-1 py-3">Sign up to create an account</h1>
			<form className="w-50 mx-auto" onSubmit={handleSubmit}>

				<div className=" mb-3">
					<label htmlFor="email" className="form-label" >Email</label>
					<input type="email" name="email" placeholder="Please enter your email" className="form-control" value={user.email} onChange={handleChange} />
				</div>
				<div className="mb-3 position-relative">
    <label className="form-label">Password</label>

    <input 
        type={showPassword ? "text" : "password"} 
        name="password" 
        className="form-control pe-5 mx-auto" 
        value={user.password} 
        onChange={handleChange}
    />

    <i 
        className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
        onClick={() => setShowPassword(!showPassword)} 
        style={{
            position: "absolute",
            right: "20px",
            bottom: "10px",
            cursor: "pointer",
            zIndex: 9999,
            color: "rgb(0, 0, 0)"
        }}
    />
</div>
				<button type="submit" className="btn btn-primary w-100">Register</button>
			</form>
			<p className="mt-3">If you do have an account then, login in <Link className="text-white" onClick={() => navigate("/")} >here</Link></p>

		</div>
	);
}; 