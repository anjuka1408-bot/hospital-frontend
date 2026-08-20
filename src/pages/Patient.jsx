import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import {
    getAllPatients,
    savePatient,
    deletePatient,
    getPatientById,
    updatePatient
} from "../services/PatientService";

import "../css/Patient.css";

function Patient() {

    const [patients, setPatients] = useState([]);

    const [patient, setPatient] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        address: "",
        disease: ""
    });

    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        loadPatients();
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

    function handleChange(event) {
        const { name, value } = event.target;

        setPatient({
            ...patient,
            [name]: value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (editingId === null) {

            savePatient(patient)
                .then(() => {
                    toast.success("Patient Saved Successfully");
                    resetForm();
                    loadPatients();
                })
                .catch((error) => {
                    console.log(error);
                });

        } else {

            updatePatient(editingId, patient)
                .then(() => {
                    toast.success("Patient Updated Successfully");
                    setEditingId(null);
                    resetForm();
                    loadPatients();
                })
                .catch((error) => {
                    console.log(error);
                });

        }
    }

    function handleDelete(id) {

        if (window.confirm("Are you sure you want to delete this patient?")) {

            deletePatient(id)
                .then(() => {
                    toast.success("Patient Deleted Successfully");
                    loadPatients();
                })
                .catch((error) => {
                    console.log(error);
                });

        }
    }

    function handleEdit(id) {

        getPatientById(id)
            .then((response) => {
                setPatient(response.data);
                setEditingId(id);
            })
            .catch((error) => {
                console.log(error);
            });

    }

    function resetForm() {
        setPatient({
            name: "",
            age: "",
            gender: "",
            phone: "",
            address: "",
            disease: ""
        });
    }

    return (
        <div className="patient-container">

            <div className="patient-page-header">

                <div>
                    <span className="patient-label">PATIENT MANAGEMENT</span>

                    <h1>Patients</h1>

                    <p>
                        Manage patient information, medical details and records.
                    </p>
                </div>

                <div className="patient-count">
                    <span>Total Patients</span>
                    <strong>{patients.length}</strong>
                </div>

            </div>


            <form onSubmit={handleSubmit} className="patient-form">
                <h2>
                    {editingId === null ? "Add Patient" : "Update Patient"}
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={patient.name}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={patient.age}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="gender"
                    placeholder="Enter Gender"
                    value={patient.gender}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="phone"
                    placeholder="Enter Phone"
                    value={patient.phone}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="address"
                    placeholder="Enter Address"
                    value={patient.address}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="text"
                    name="disease"
                    placeholder="Enter Disease"
                    value={patient.disease}
                    onChange={handleChange}
                />
                <br /><br />

                <button type="submit">
                    {editingId === null ? "Save Patient" : "Update Patient"}
                </button>

            </form>

            <hr />

            <h2>Patient List</h2>

            <table className="patient-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Disease</th>
                    <th>Action</th>
                </tr>
                </thead>

                <tbody>
                {[...patients]
                    .sort((a, b) => a.patientId - b.patientId)
                    .map((patient) => (
                    <tr key={patient.patientId}>
                        <td>{patient.patientId}</td>
                        <td>{patient.name}</td>
                        <td>{patient.age}</td>
                        <td>{patient.gender}</td>
                        <td>{patient.phone}</td>
                        <td>{patient.disease}</td>
                        <td>
                            <button onClick={() => handleEdit(patient.patientId)}>
                                Edit
                            </button>

                            {" "}

                            <button onClick={() => handleDelete(patient.patientId)}>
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

export default Patient;