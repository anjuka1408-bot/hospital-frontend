import "../css/Appointment.css";
import { useState, useEffect } from "react";
import { getAllPatients } from "../services/PatientService";
import { getAllDoctors } from "../services/DoctorService";
import {
    getAllAppointments,
    saveAppointment,
    updateAppointment,
    deleteAppointment
} from "../services/AppointmentService";
import { toast } from "react-toastify";

function Appointment() {

    const [appointment, setAppointment] = useState({
        patientId: "",
        doctorId: "",
        appointmentDate: "",
        disease: ""
    });

    const [patients, setPatients] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [appointments, setAppointments] = useState([]);

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {

        loadPatients();
        loadDoctors();
        loadAppointments();

    }, []);

    function loadPatients() {

        getAllPatients()
            .then((response) => {
                setPatients(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }

    function loadDoctors() {

        getAllDoctors()
            .then((response) => {
                setDoctors(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }

    function loadAppointments() {

        getAllAppointments()
            .then((response) => {
                setAppointments(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }

    function handleChange(event) {

        const { name, value } = event.target;

        setAppointment({
            ...appointment,
            [name]: value
        });

    }

    function handleSubmit(event) {

        event.preventDefault();

        const appointmentData = {

            appointmentDate: appointment.appointmentDate,

            disease: appointment.disease,

            patient: {
                patientId: appointment.patientId
            },

            doctor: {
                doctorId: appointment.doctorId
            }

        };

        if (editingId === null) {

            saveAppointment(appointmentData)
                .then(() => {

                    toast.success("Appointment Saved Successfully");

                    resetForm();

                    loadAppointments();

                })
                .catch((error) => {
                    console.log(error);
                });

        } else {

            updateAppointment(editingId, appointmentData)
                .then(() => {

                    toast.success("Appointment Updated Successfully");

                    resetForm();

                    setEditingId(null);

                    loadAppointments();

                })
                .catch((error) => {
                    console.log(error);
                });

        }

    }

    function handleEditAppointment(appointment) {

        setEditingId(appointment.appointmentId);

        setAppointment({

            patientId: appointment.patient?.patientId || "",
            doctorId: appointment.doctor?.doctorId || "",
            appointmentDate: appointment.appointmentDate || "",
            disease: appointment.disease || ""

        });

    }

    function handleDeleteAppointment(id) {

        if (window.confirm("Are you sure you want to delete this appointment?")) {

            deleteAppointment(id)
                .then(() => {

                    toast.success("Appointment Deleted Successfully");

                    loadAppointments();

                })
                .catch((error) => {
                    console.log(error);
                });

        }

    }

    function resetForm() {

        setAppointment({

            patientId: "",
            doctorId: "",
            appointmentDate: "",
            disease: ""

        });

    }

    return (

        <div className="appointment-container">

            <div className="appointment-page-header">

                <div>
                <span className="appointment-label">
                    APPOINTMENT MANAGEMENT
                </span>

                    <h1>Appointments</h1>

                    <p>
                        Schedule and manage patient appointments with doctors.
                    </p>
                </div>

                <div className="appointment-count">
                    <span>Total Appointments</span>
                    <strong>{appointments.length}</strong>
                </div>

            </div>


            <form
                className="appointment-form"
                onSubmit={handleSubmit}
            >

                <h2>
                    {editingId === null
                        ? "Add Appointment"
                        : "Update Appointment"}
                </h2>

                <select
                    name="patientId"
                    value={appointment.patientId}
                    onChange={handleChange}
                >

                    <option value="">
                        Select Patient
                    </option>

                    {patients.map((patient) => (

                        <option
                            key={patient.patientId}
                            value={patient.patientId}
                        >
                            {patient.name}
                        </option>

                    ))}

                </select>

                <br /><br />

                <select
                    name="doctorId"
                    value={appointment.doctorId}
                    onChange={handleChange}
                >

                    <option value="">
                        Select Doctor
                    </option>

                    {doctors.map((doctor) => (

                        <option
                            key={doctor.doctorId}
                            value={doctor.doctorId}
                        >
                            {doctor.name}
                        </option>

                    ))}

                </select>

                <br /><br />

                <input
                    type="date"
                    name="appointmentDate"
                    value={appointment.appointmentDate}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="disease"
                    placeholder="Enter Disease"
                    value={appointment.disease}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    {editingId === null
                        ? "Save Appointment"
                        : "Update Appointment"}
                </button>

            </form>

            <hr />

            <h2>Appointment List</h2>

            <table className="appointment-table">

                <thead>

                <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Disease</th>
                    <th>Actions</th>
                </tr>

                </thead>

                <tbody>

                {[...appointments]
                    .sort((a, b) => a.appointmentId - b.appointmentId)
                    .map((appointment) => (

                    <tr key={appointment.appointmentId}>

                        <td>
                            {appointment.appointmentId}
                        </td>

                        <td>
                            {appointment.patient?.name}
                        </td>

                        <td>
                            {appointment.doctor?.name}
                        </td>

                        <td>
                            {appointment.appointmentDate}
                        </td>

                        <td>
                            {appointment.disease}
                        </td>

                        <td>

                            <button
                                onClick={() =>
                                    handleEditAppointment(appointment)
                                }
                            >
                                Edit
                            </button>

                            {" "}

                            <button
                                onClick={() =>
                                    handleDeleteAppointment(
                                        appointment.appointmentId
                                    )
                                }
                            >
                                Delete
                            </button>

                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>

    );

}

export default Appointment;