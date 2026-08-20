import "../css/Doctor.css";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

import {
    getAllDoctors,
    saveDoctor,
    updateDoctor,
    deleteDoctor
} from "../services/DoctorService";

function Doctor() {

    const [doctors, setDoctors] = useState([]);

    const [doctor, setDoctor] = useState({
        name: "",
        specialization: "",
        phone: "",
        email: ""
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadDoctors();
    }, []);

    function loadDoctors() {

        getAllDoctors()
            .then((response) => {
                setDoctors(response.data);
            })
            .catch((error) => {
                console.log(error);
            });

    }

    function handleChange(event) {

        const { name, value } = event.target;

        setDoctor({
            ...doctor,
            [name]: value
        });

    }

    function handleSubmit(event) {

        event.preventDefault();

        if (editingId === null) {

            saveDoctor(doctor)
                .then(() => {

                    toast.success("Doctor Saved Successfully");

                    resetForm();

                    loadDoctors();

                })
                .catch((error) => {
                    console.log(error);
                });

        }
        else {

            updateDoctor(editingId, doctor)
                .then(() => {

                    toast.success("Doctor Updated Successfully");

                    setEditingId(null);

                    resetForm();

                    loadDoctors();

                })
                .catch((error) => {
                    console.log(error);
                });

        }

    }

    function handleEditDoctor(doctorData) {

        setDoctor({
            name: doctorData.name,
            specialization: doctorData.specialization,
            phone: doctorData.phone,
            email: doctorData.email
        });

        setEditingId(doctorData.doctorId);

    }

    function handleDeleteDoctor(id) {

        if (window.confirm("Are you sure you want to delete this doctor?")) {

            deleteDoctor(id)
                .then(() => {

                    toast.success("Doctor Deleted Successfully");

                    loadDoctors();

                })
                .catch((error) => {
                    console.log(error);
                });

        }

    }

    function resetForm() {

        setDoctor({
            name: "",
            specialization: "",
            phone: "",
            email: ""
        });

    }

    return (
        <div className="doctor-container">

            <div className="doctor-page-header">

                <div>
                <span className="doctor-label">
                    MEDICAL STAFF MANAGEMENT
                </span>

                    <h1>Doctors</h1>

                    <p>
                        Manage doctors, specializations and contact information.
                    </p>
                </div>

                <div className="doctor-count">
                    <span>Total Doctors</span>
                    <strong>{doctors.length}</strong>
                </div>

            </div>


            <form onSubmit={handleSubmit} className="doctor-form">

                <h2>
                    {editingId === null ? "Add Doctor" : "Update Doctor"}
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Doctor Name"
                    value={doctor.name}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="specialization"
                    placeholder="Enter Specialization"
                    value={doctor.specialization}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone"
                    value={doctor.phone}
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={doctor.email}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    {editingId === null ? "Save Doctor" : "Update Doctor"}
                </button>

            </form>

            <hr />

            <h2>Doctor List</h2>

            <table className="doctor-table">

                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Specialization</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Action</th>
                </tr>
                </thead>

                <tbody>

                {[...doctors]
                    .sort((a, b) => a.doctorId - b.doctorId)
                    .map((doctor) => (

                    <tr key={doctor.doctorId}>

                        <td>{doctor.doctorId}</td>
                        <td>{doctor.name}</td>
                        <td>{doctor.specialization}</td>
                        <td>{doctor.phone}</td>
                        <td>{doctor.email}</td>

                        <td>

                            <button
                                type="button"
                                onClick={() => handleEditDoctor(doctor)}
                            >
                                Edit
                            </button>

                            {" "}

                            <button
                                type="button"
                                onClick={() => handleDeleteDoctor(doctor.doctorId)}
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

export default Doctor;