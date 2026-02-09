import { useState } from 'react';

export default function RegisterForm() {
  const [form, setForm] = useState({
    firstName: 'Luke',
    lastName: 'Jones',
    email: 'lukeJones@sculpture.com',
  });

  // 2. Function handler for lastName
  function handleLastNameChange(e) {
    setForm({
      ...form,
      lastName: e.target.value,
    });
  }

  // 3. Function handler for email using a separate variable
  function handleEmailChange(e) {
    const newEmail = e.target.value; // 📝 separate variable used here
    setForm({
      ...form,
      email: newEmail,
    });
  }

  return (
    <>
      {/* 1. Inline handler for firstName */}
      <label>
        First name:
        <input
          value={form.firstName}
          onChange={(e) => {
            setForm({
              ...form,
              firstName: e.target.value,
            });
          }}
        />
      </label>

      {/* 2. Separate function handler for lastName */}
      <label>
        Last name:
        <input
          value={form.lastName}
          onChange={handleLastNameChange}
        />
      </label>

      {/* 3. Separate function handler with variable assignment for email */}
      <label>
        Email:
        <input
          value={form.email}
          onChange={handleEmailChange}
        />
      </label>

      <p>
        {form.firstName} {form.lastName} ({form.email})
      </p>
    </>
  );
}
