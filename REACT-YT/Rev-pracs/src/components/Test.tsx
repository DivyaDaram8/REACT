import { CSSProperties, Dispatch, SetStateAction, useState } from 'react';

interface CreateUserFormProps {
  setUserWasCreated: Dispatch<SetStateAction<boolean>>;
}

function CreateUserForm({ setUserWasCreated }: CreateUserFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [clientErrors, setClientErrors] = useState<string[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);

  const token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOlsiZGl2eWFkYXJhbTA0MTZAZ21haWwuY29tIl0sImlzcyI6Imhlbm5nZS1hZG1pc3Npb24tY2hhbGxlbmdlIiwic3ViIjoiY2hhbGxlbmdlIn0.LVXdycDKHxk8VEtYkn2wxHx9NoSf6ohVL8LkFhNQuXQ';
  const API_URL = `https://api.challenge.hennge.com/password-validation-challenge-api/${token}/challenge-signup`;

  const validatePassword = (pwd: string) => {
    const errors = [];
    if (pwd.length < 10) errors.push('Password must be at least 10 characters long');
    if (pwd.length > 24) errors.push('Password must be at most 24 characters long');
    if (/\s/.test(pwd)) errors.push('Password cannot contain spaces');
    if (!/[0-9]/.test(pwd)) errors.push('Password must contain at least one number');
    if (!/[A-Z]/.test(pwd)) errors.push('Password must contain at least one uppercase letter');
    if (!/[a-z]/.test(pwd)) errors.push('Password must contain at least one lowercase letter');
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    const validationErrors = validatePassword(password);
    setClientErrors(validationErrors);

    if (!username || validationErrors.length > 0) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        setUserWasCreated(true);
      } else if (response.status === 400) {
        setApiError('Sorry, the entered password is not allowed, please try a different one.');
      } else if (response.status === 401 || response.status === 403) {
        setApiError('Not authenticated to access this resource.');
      } else {
        setApiError('Something went wrong, please try again.');
      }
    } catch {
      setApiError('Something went wrong, please try again.');
    }
  };

  return (
    <div style={formWrapper}>
      <form style={form} onSubmit={handleSubmit}>
        <label style={formLabel} htmlFor="username">Username</label>
        <input
          style={formInput}
          id="username"
          name="username"
          aria-invalid={!username ? 'true' : 'false'}
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setApiError(null);
          }}
        />

        <label style={formLabel} htmlFor="password">Password</label>
        <input
          style={formInput}
          id="password"
          name="password"
          type="password"
          aria-invalid={clientErrors.length > 0 ? 'true' : 'false'}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setClientErrors(validatePassword(e.target.value));
            setApiError(null);
          }}
        />

        {clientErrors.length > 0 && (
          <ul style={{ color: 'red', paddingLeft: '20px' }}>
            {clientErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}

        {apiError && (
          <p style={{ color: 'red' }}>{apiError}</p>
        )}

        <button style={formButton} type="submit">Create User</button>
      </form>
    </div>
  );
}

export { CreateUserForm };

const formWrapper: CSSProperties = {
  maxWidth: '500px',
  width: '80%',
  backgroundColor: '#efeef5',
  padding: '24px',
  borderRadius: '8px',
};

const form: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const formLabel: CSSProperties = {
  fontWeight: 700,
};

const formInput: CSSProperties = {
  outline: 'none',
  padding: '8px 16px',
  height: '40px',
  fontSize: '14px',
  backgroundColor: '#f8f7fa',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  borderRadius: '4px',
};

const formButton: CSSProperties = {
  outline: 'none',
  borderRadius: '4px',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  backgroundColor: '#7135d2',
  color: 'white',
  fontSize: '16px',
  fontWeight: 500,
  height: '40px',
  padding: '0 8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '8px',
  alignSelf: 'flex-end',
  cursor: 'pointer',
};
