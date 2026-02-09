import React, { useState } from 'react';

function UserProfileForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');
    const [pin, setPin] = useState('');
    const [profiles, setProfiles] = useState([]);
    const [editIndex, setEditIndex] = useState(null); // null means not editing

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email || !age || !city || !pin) {
            alert("Please fill in all fields!");
            return;
        }

        const newProfile = {
            name,
            email,
            age,
            address: {
                city,
                pin
            }
        };

        if (editIndex !== null) {
            // Update existing profile
            const updated = [...profiles];
            updated[editIndex] = newProfile;
            setProfiles(updated);
            setEditIndex(null); // reset editing mode
        } else {
            // Add new profile
            setProfiles([...profiles, newProfile]);
        }

        // Reset form
        setName('');
        setEmail('');
        setAge('');
        setCity('');
        setPin('');
    };

    const handleDelete = (index) => {
        const filtered = profiles.filter((_, i) => i !== index);
        setProfiles(filtered);
        if (editIndex === index) {
            setEditIndex(null); // cancel editing if deleted
        }
    };

    const handleEdit = (index) => {
        const profile = profiles[index];
        setName(profile.name);
        setEmail(profile.email);
        setAge(profile.age);
        setCity(profile.address.city);
        setPin(profile.address.pin);
        setEditIndex(index);
    };

    return (
        <div>
            <h1>User Profile Form</h1>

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
                <button type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
            </form>

            <h2>Submitted Profiles:</h2>
            {profiles.length === 0 ? (
                <p>No profiles yet.</p>
            ) : (
                <ul>
                    {profiles.map((profile, index) => (
                        <li key={index}>
                            <strong>{profile.name}</strong> ({profile.email})
                            <br />
                            Age: {profile.age}
                            <br />
                            Address: {profile.address.city}, {profile.address.pin}
                            <br />
                            <button onClick={() => handleEdit(index)}>Edit</button>
                            <button onClick={() => handleDelete(index)} style={{ marginLeft: '8px' }}>Delete</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default UserProfileForm;
