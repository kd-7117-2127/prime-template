import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="logo">
                ReactTemplate
            </div>

            <div className="links">

                <NavLink to="/">
                    Home
                </NavLink>

                <NavLink to="/about">
                    About
                </NavLink>

                <NavLink to="/services">
                    Services
                </NavLink>

                <NavLink to="/contact">
                    Contact
                </NavLink>

            </div>

        </nav>
    );
}

export default Navbar;
