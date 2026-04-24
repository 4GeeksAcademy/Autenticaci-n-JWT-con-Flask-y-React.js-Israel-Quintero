import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";


export const Footer = () => {
  const navigate = useNavigate()
  const { store, dispatch } = useGlobalReducer();
  const isLogged = store.token

  console.log("TOKEN:", store.email)


  return (
    <>
      {!isLogged ? (

        <footer className="footer mt-auto py-3 text-center bg-black text-white">
          <div className="card text-center bg-secondary-subtle " />

          <div className="card bg-black text-white  mb-5">
            <div className="card-body hover-underline">

              <h1 className="hover-underline"> "Upgradehub is your favorite´s bloggers space to post news about men topics of interests" </h1>
            </div>
          </div>


          <div className=" container-cards d-flex d-flex justify-content-center gap-5 mb-3 ">

            <div className="card transmision" style={{ width: "18rem" }}>
              <img src="https://interiordesignermagazine.co.uk/wp-content/uploads/2024/08/ElDepartamento_NudeProject_Ibiza_11-scaled.jpg" className="card-img-top transmision" alt="..." />
              <div className="card-body bg bg-dark text-white">
                <p className="card-text transmision">Get the latest updates of the best fashions brands in the market</p>
              </div>
            </div>



            <div className="card transmision" style={{ width: "18rem" }}>
              <img src="https://hos-trikots.de/cdn/shop/files/patch027.jpg?v=1746963799" className="card-img-top" alt="..." />
              <div className="card-body bg bg-dark text-white">
                <p className="card-text">Weekly news about the "Champions league".</p>
              </div>
            </div>

            <div className="card transmision" style={{ width: "18rem" }}>
              <img src="https://i.pinimg.com/1200x/44/de/65/44de653883eca1896ac9862989edeaa0.jpg" className="card-img-top" alt="..." />
              <div className="card-body bg bg-dark text-white">
                <p className="card-text">Cars</p>
              </div>
            </div>


            <div className="card transmision" style={{ width: "18rem" }}>
              <img src="https://i.pinimg.com/1200x/9b/e9/e1/9be9e19098f5f31e459fbe11293718d3.jpg" className="card-img-top" alt="..." />
              <div className="card-body bg bg-dark text-white">
                <p className="card-text">Sports</p>
              </div>
            </div>


          </div>





          <div className="hover-underline">
            <h1 className="mt-3 hover-underline">Join Upgradehub to stay updated on your favorites topics of interest</h1>
          </div>
          {/* <p className="">Click <u onClick={() => navigate("/register")}>here</u> to create an account</p> */}




          <div className="container">
            <div className="cube mx-auto">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>

            <div className="cube ">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>

            <div className="cube">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>
          </div>

        </footer>
      )
      :(
      <div className="">
      <div className="text-center mt-5"> <h1 className="text-center hover-underline"> 
      "Upgradehub is your favorite´s bloggers space to post news about men topics of interests" 
      </h1></div>

      <div className="container">
            <div className="cube mx-auto">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>

            <div className="cube ">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>

            <div className="cube">
              <div style={{ "--x": -1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 0, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
              <div style={{ "--x": 1, "--y": 0 }}>
                <span style={{ "--i": 3 }}></span>
                <span style={{ "--i": 2 }}></span>
                <span style={{ "--i": 1 }}></span>
              </div>
            </div>
          </div>
         
          </div>
          
        )}
      
     
</>


  )
};
