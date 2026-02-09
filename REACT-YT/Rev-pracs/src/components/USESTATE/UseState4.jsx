import React, { useState } from 'react';

function EditDeleteSearch() {
  const [data, setData] = useState([
    { id: 1, user: 'John', email: 'john@example.com' },
    { id: 2, user: 'Jane', email: 'jane@example.com' },
    { id: 3, user: 'Mike', email: 'mike@example.com' },
  ]);

  const [editIndex, setEditIndex] = useState(null);
  const [search, setSearch] = useState('');
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');

  // Handle adding new or updating existing users
  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.trim() && email.trim()) {
      if (editIndex !== null) {
        // Update existing entry
        setData((prev) => {
          const updatedData = [...prev];
          updatedData[editIndex] = { ...updatedData[editIndex], user, email };
          return updatedData;
        });
        setEditIndex(null); // Reset edit mode
      } else {
        // Add new entry
        setData((prev) => [
          ...prev,
          { id: Date.now(), user, email }, // Use Date.now() for unique ID
        ]);
      }
      setUser('');
      setEmail('');
    } else {
      alert('Please fill in both fields.');
    }
  };

  // Handle editing a user
  const handleEdit = (index) => {
    setEditIndex(index);
    setUser(data[index].user);
    setEmail(data[index].email);
  };

  // Handle deleting a user
  const handleDelete = (index) => {
    if (editIndex === index) {
      alert('You cannot delete while editing this item!');
    } else {
      setData((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Handle search input
  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  // Filtered data based on search query
  const filteredData = data.filter(
    (item) =>
      item.user.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Edit, Delete & Search Example</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={handleSearch}
      />
      <hr />

      {/* List of users */}
      <ul>
        {filteredData.map((item, index) => (
          <li key={item.id}>
            {item.user} - {item.email}
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Form to Add/Edit user */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={user}
          placeholder="Enter username"
          onChange={(e) => setUser(e.target.value)}
        />
        <input
          type="text"
          value={email}
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">{editIndex !== null ? 'Update' : 'Add'} User</button>
      </form>
    </div>
  );
}

export default EditDeleteSearch;
