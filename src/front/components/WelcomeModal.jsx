import React, { useEffect, useState } from "react"
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { editProfile } from "../services/backendServices.js";
import { Link, useNavigate } from "react-router-dom";

export const WelcomeModal = ({ show,
  onClose }) => {

  const { store, dispatch } = useGlobalReducer()
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)


  // const handleChange = (e) =>{
  //     setUser({
  //         ...user,
  //         [e.target.name]: e.target.value

  //     })
  // }


  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username) {
      alert("Please complete the missing fields")
      return
    }
    console.log("editando");
    
    setSaving(true)
    editProfile(username)
    setSaving(false)
    onClose()
    navigate("/")
  }



  useEffect(() => {
    if (show) {
      setUsername("");
      setError(""),
        setSaving(false)
    }
  }, [show])
  if (!show)
    return null;
  console.log(show);

  return (

    <div>
      <p>Hola</p>
      <div className="modal show fade d-block  " tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content border border-white">
            <div className="modal-header bg bg-black">
              <h5 className="modal-title">Since this is your first time logging in, you need to provide a username for your account</h5>
              
              <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={onClose}></button>
            </div>
            <div className="modal-body bg bg-black ">
              <div className=" mb-3">
                <label htmlFor="email" className="form-label" >Username</label>
                
                <input type="text" name="username" placeholder="Please enter your username" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} />
                
              </div>
                                        <p>Once you submit your username, please log in again</p>

            </div>
            <div className="modal-footer bg bg-black">
              <button type="button" className="btn btn-primary " onClick={handleSubmit}>Save changes</button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 