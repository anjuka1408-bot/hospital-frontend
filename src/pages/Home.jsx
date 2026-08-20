import { useEffect, useState } from "react";
import {
    FaUserInjured,
    FaUserMd,
    FaCalendarCheck
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { getAllPatients } from "../services/PatientService";
import "../css/Home.css";
import hospitalImage from "../assets/hospital.png";
import { getAllDoctors } from "../services/DoctorService";
import { getAllAppointments } from "../services/AppointmentService";

function Home() {

    const [patientCount, setPatientCount] = useState(0);
    const [doctorCount, setDoctorCount] = useState(0);
    const [appointmentCount, setAppointmentCount] = useState(0);
    const [displayPatient, setDisplayPatient] = useState(0);
    const [displayDoctor, setDisplayDoctor] = useState(0);
    const [displayAppointment, setDisplayAppointment] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {

        getAllPatients()
            .then((response) => {
                setPatientCount(response.data.length);
            })
            .catch((error) => {
                console.log(error);
            });

        getAllDoctors()
            .then((response) => {
                setDoctorCount(response.data.length);
            })
            .catch((error) => {
                console.log(error);
            });

        getAllAppointments()
            .then((response) => {
                setAppointmentCount(response.data.length);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);
    useEffect(() => {

        let count = 0;

        const timer = setInterval(() => {

            if (count < patientCount) {
                count++;
                setDisplayPatient(count);
            } else {
                clearInterval(timer);
            }

        }, 80);

        return () => clearInterval(timer);

    }, [patientCount]);

    useEffect(() => {

        let count = 0;

        const timer = setInterval(() => {

            if (count < doctorCount) {
                count++;
                setDisplayDoctor(count);
            } else {
                clearInterval(timer);
            }

        }, 80);

        return () => clearInterval(timer);

    }, [doctorCount]);

    useEffect(() => {

        let count = 0;

        const timer = setInterval(() => {

            if (count < appointmentCount) {
                count++;
                setDisplayAppointment(count);
            } else {
                clearInterval(timer);
            }

        }, 80);

        return () => clearInterval(timer);

    }, [appointmentCount]);

    return (
        <div className="home-container">

            {/* HERO SECTION */}
            <div className="welcome-card">

                <h1>🏥 Hospital Management System</h1>

                <p>
                    Welcome to the Hospital Management System.
                    Manage Patients, Doctors and Appointments efficiently
                    from one place.
                </p>

                <div className="hero-buttons">

                    <button
                        className="primary-btn"
                        onClick={() => navigate("/patients")}
                    >
                        View Patients
                    </button>

                    <button
                        className="secondary-btn"
                        onClick={() => navigate("/appointments")}
                    >
                        Book Appointment
                    </button>

                </div>

            </div>


            {/* STATISTICS CARDS */}
            <div className="dashboard">

                <div
                    className="card patient-card"
                    onClick={() => navigate("/patients")}
                >
                    <FaUserInjured className="icon" />

                    <h2>Patients</h2>

                    <h1>{displayPatient}</h1>

                    <p>Total Patients</p>
                </div>


                <div
                    className="card doctor-card"
                    onClick={() => navigate("/doctors")}
                >
                    <FaUserMd className="icon" />

                    <h2>Doctors</h2>

                    <h1>{displayDoctor}</h1>

                    <p>Total Doctors</p>
                </div>


                <div
                    className="card appointment-card"
                    onClick={() => navigate("/appointments")}
                >
                    <FaCalendarCheck className="icon" />

                    <h2>Appointments</h2>

                    <h1>{displayAppointment}</h1>

                    <p>Total Appointments</p>
                </div>

            </div>


            {/* ABOUT / HOSPITAL SECTION */}
            <div className="about-section">

                <div className="about-image">
                    <img
                        src={hospitalImage}
                        alt="Hospital Management System"
                    />
                </div>

                <div className="about-text">

                    <h2>Why Choose Our Hospital?</h2>

                    <p>
                        Our Hospital Management System provides a modern,
                        secure and efficient way to manage patients,
                        doctors and appointments.

                        We help hospitals simplify their daily workflow,
                        reduce paperwork and improve patient care.
                    </p>

                    <div className="features">

                        <div className="feature">
                            👨‍⚕️ Experienced Doctors
                        </div>

                        <div className="feature">
                            📅 Online Appointments
                        </div>

                        <div className="feature">
                            🩺 Modern Healthcare
                        </div>

                        <div className="feature">
                            🚑 Emergency Support
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Home;