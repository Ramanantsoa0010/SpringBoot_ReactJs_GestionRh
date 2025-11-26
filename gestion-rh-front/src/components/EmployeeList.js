import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);

    // Charger les employés au démarrage
    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/employees');
            setEmployees(response.data);
        } catch (error) {
            console.error('Erreur lors du fetch des employés', error);
        }
    };

    return (
        <div>
            <h2>Liste des employés</h2>
            <ul>
                {employees.map(emp => (
                    <li key={emp.id}>
                        {emp.firstName} {emp.lastName} - {emp.email} - {emp.position}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EmployeeList;
