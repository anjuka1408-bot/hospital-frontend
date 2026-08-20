import { FaHospital } from "react-icons/fa";
import "../css/Header.css";

function Header() {
    return (
        <header>

            <div className="header-content">

                <FaHospital className="hospital-logo"/>

                <div>
                    <h1>Hospital Management System</h1>
                    <p>React • Spring Boot • PostgreSQL</p>
                </div>

            </div>

        </header>
    );
}

export default Header;