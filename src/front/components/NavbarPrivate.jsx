import { Link } from "react-router-dom";

export const Navbar = () => {

	return (
		<nav class="navbar navbar-expand-lg bg-body-tertiary">
			<div class="container-fluid">
				<a class="navbar-brand" href="#">
					<img src="https://www.upgrade-hub.com/logoupgradehub.svg "
					
					className="imagenNav"
					alt="descripcion"></img>
				</a>

				
				(<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
					<i class="fa-solid fa-circle-user" style="color: rgb(0, 0, 0);"></i>
				</button>)
				
			</div>
		</nav>
	);
};