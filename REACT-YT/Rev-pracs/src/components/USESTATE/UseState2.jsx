import React, { useState } from 'react';

function UserProfileForm() {
    // States
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');
    const [pin, setPin] = useState('');
    const [profiles, setProfiles] = useState([]);  // To store the list of profiles

    // Form submit handler
    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        if (!name || !email || !age || !city || !pin) {
            alert("Please fill in all fields!");
            return;
        }

        // Creating a profile object
        const newProfile = {
            name,
            email,
            age,
            address: {
                city,
                pin
            }
        };

        // Update profiles list
        setProfiles((prevProfiles) => [...prevProfiles, newProfile]);

        // Clear form fields
        setName('');
        setEmail('');
        setAge('');
        setCity('');
        setPin('');
    };

    return (
        <div>
            <h1>User Profile Form</h1>
            
            {/* Form */}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={name}
                    placeholder="Enter name"
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    value={email}
                    placeholder="Enter email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="number"
                    value={age}
                    placeholder="Enter age"
                    onChange={(e) => setAge(e.target.value)}
                />
                <input
                    type="text"
                    value={city}
                    placeholder="Enter city"
                    onChange={(e) => setCity(e.target.value)}
                />
                <input
                    type="text"
                    value={pin}
                    placeholder="Enter pin code"
                    onChange={(e) => setPin(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>

            {/* Displaying Profiles */}
            <h2>Submitted Profiles:</h2>
            <ul>
                {profiles.map((profile, index) => (
                    <li key={index}>
                        <strong>{profile.name}</strong> ({profile.email})
                        <br />
                        Age: {profile.age}
                        <br />
                        Address: {profile.address.city}, {profile.address.pin}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default UserProfileForm;
