import React, { useState } from 'react';
import axios from 'axios';

const AddEmployee = () => {
    const [employee, setEmployee] = useState({
        firstName: "",
        lastName: "",
        email: "",
        position: ""
    });

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8080/api/employees", employee);
            alert("Employé ajouté avec succès !");
        } catch (error) {
            console.error("Erreur lors de l'ajout", error);
            alert("Erreur lors de l'ajout");
        }
    };

    return (
        <div>
            <h2>Ajouter un employé</h2>
            <form onSubmit={handleSubmit}>
                <input name="firstName" placeholder="Prénom" onChange={handleChange} />
                <input name="lastName" placeholder="Nom" onChange={handleChange} />
                <input name="email" placeholder="Email" onChange={handleChange} />
                <input name="position" placeholder="Poste" onChange={handleChange} />
                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
};

export default AddEmployee;
