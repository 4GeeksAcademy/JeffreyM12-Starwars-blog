import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {

	const {store, dispatch} =useGlobalReducer()

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/" className="navbar-brand">
					<span className="navbar-brand mb-0 h1">Star Wars</span>
					{/* <i className="fa-solid fa-jedi"></i> */}
				</Link>
				<div className="dropdown ml-auto">
					<button className="btn btn-primary dropdown-toggle" 
					type="button"
					id="dropdownMenuButton"
					data-bs-toggle="dropdown" 
					aria-haspopup="true" 
					aria-expanded="false">
						Favorites
					<span className="badge bg-secondary">{store.favorites.length}</span>
					</button>
					<ul className="dropdown-menu">
						{store.favorites.map((favorite, index) => (
							<li className = "d-flex justify-content-between" key = {index}>
								<Link to={`/details/${favorite.type}/${favorite.uid}`}>
									<p>{favorite.name}</p>
								</Link>
								<button onClick={() => dispatch({payload:{name: favorite.name, type: favorite.type, uid: favorite.uid},type: "TOGGLE_FAVORITES"})}>X</button>
							</li>
						))}
					</ul>
				</div>
			</div>
		</nav>
	);
};