import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const navigate = useNavigate()
  const { store, dispatch } = useGlobalReducer()



  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          <img
            src="https://www.upgrade-hub.com/logoupgradehub.svg"
            className="imagenNav"
            alt="descripcion"
          />
        </Link>

        {store.token && (
          <>
            <i type="button" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
              className="fa-solid fa-circle-user usuario fa-3x"
              style={{ color: "rgb(0, 0, 0)" }}
            />

            <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static"
              data-bs-keyboard="false" tabIndex="-1"
              aria-labelledby="staticBackdropLabel" aria-hidden="true">
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h1 className="modal-title fs-5" id="staticBackdropLabel">
                   Welcome {store.user?.username}!
                    </h1>
                    <button type="button" className="btn-close"
                      data-bs-dismiss="modal" aria-label="Close" />
                  </div>
                  <div className="modal-body">
                    <p>Click the button bellow to logout from your account</p>
                  </div>
                  <div className="modal-footer">
                    <button
                      onClick={() => {

                        const modal = document.getElementById("staticBackdrop")
                        const bootstrapModal = window.bootstrap.Modal.getInstance(modal)
                        bootstrapModal.hide()

                        modal.addEventListener("hidden.bs.modal", () => {
                          dispatch({ type: "remove_token" })
                          navigate("/")
                        }, { once: true })
                      }}
                      className="button-28"
                      role="button"
                    >
                      Logout <i className="fa-solid fa-arrow-right" style={{ color: "rgb(0, 0, 0)" }} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

      </div>
    </nav>
  );
};