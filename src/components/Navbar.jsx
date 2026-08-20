import { Link } from "react-router-dom";
import {
    FaHome,
    FaUserInjured,
    FaUserMd,
    FaCalendarCheck,
    FaHospital
} from "react-icons/fa";

import "../css/Navbar.css";

function Navbar() {

    return (

        <nav className="sidebar">

            <div className="sidebar-logo">

                <FaHospital />

                <h2>Hospital</h2>

            </div>


            <div className="sidebar-menu">

                <Link to="/" className="nav-link">

                    <FaHome />

                    <span>Dashboard</span>

                </Link>


                <Link to="/patients" className="nav-link">

                    <FaUserInjured />

                    <span>Patients</span>

                </Link>


                <Link to="/doctors" className="nav-link">

                    <FaUserMd />

                    <span>Doctors</span>

                </Link>


                <Link to="/appointments" className="nav-link">

                    <FaCalendarCheck />

                    <span>Appointments</span>

                </Link>

            </div>

        </nav>

    );

}

export default Navbar;