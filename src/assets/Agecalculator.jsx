import React, { useState } from 'react';
import './Agecalculator.css'

function Agecalculator() {
    const [birthdate, setBirthdate] = useState('');
    const [age, setAge] = useState(null);

    const Calculateage = (e) => {
        e.preventDefault();
        const birthDate = new Date(birthdate);
        const today = new Date();

        let calculateAge = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            calculateAge--;
        }

        const resultString = `Your age is: ${calculateAge} years`;
        setAge(resultString);
    };

    return (
        <div className='container'>
            <form onSubmit={Calculateage}>
                <div className='content'>
                    <h2>Age Calculator</h2>
                    <input
                        type='date'
                        onChange={(e) => setBirthdate(e.target.value)}
                    />
                    <button type="submit">Calculate Age</button>
                </div>
            </form>
            {age && <h2>{age}</h2>}
        </div>
    );
}

export default Agecalculator;
