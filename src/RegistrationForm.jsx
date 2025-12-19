import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './RegistrationForm.css';
import { useNavigate } from 'react-router-dom';
import Login from './Login';

const RegistrationForm = () => {
    const nav=useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [registeredUsers, setRegisteredUsers] = useState([]);

    // Fetch users when component mounts
    useEffect(() => {
        fetchAllUsers();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Clear messages when user types
        setMessage('');
        setError('');
    };

    // Handle form submission
    const handleSubmit = async (e) => {
       
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');
        const getAllUsers = await axios.get("http://localhost:8080/api/users/");
        console.log(getAllUsers)
        const exists = getAllUsers.data.some((user) => 
            user.email == formData.email
        );

       
        // Basic frontend validation
        if (!formData.username.trim()) {
            setError('Username is required');
            setLoading(false);
            return;
        }

        if (!formData.email.trim()) {
            setError('Email is required');
            setLoading(false);
            return;
        }


        if (exists) {
            setMessage("Email already exists");
            setTimeout(() => setMessage(""), 3000);
            setFormData({ username: '',
        email: '',
        password: ''})
           
            setLoading(false);
             return;
        }
        else {
            try {
                const response = await axios.post(
                    'http://localhost:8080/api/users/register',
                    formData,
                    {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    }
                );

                setMessage(response.data.message || 'Registration successful!');

                nav("/login");

                // Clear form
                setFormData({
                    username: '',
                    email: '',
                    password: ''
                });

                // Fetch all users to update the list
                await fetchAllUsers();

            } catch (err) {
                console.error('Error during registration:', err);

                if (err.response) {
                    setError(err.response.data.error || 'Registration failed');
                } else if (err.request) {
                    setError('Cannot connect to server. Make sure backend is running on port 8080.');
                } else {
                    setError('An error occurred: ' + err.message);
                }
            } finally {
                setLoading(false);
            }
        }
       
       
    };

    // Fetch all registered users
    const fetchAllUsers = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/users/');
            setRegisteredUsers(response.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        }
    };

    // Clear all messages
    const clearMessages = () => {
        setMessage('');
        setError('');
    };

    // Delete user function - FIXED
    const deleteUser = async(email,index) => {
        // Create a new array without the user at the specified index
        const updatedUsers = registeredUsers.filter((user, i) => i !== index);
        setRegisteredUsers(updatedUsers);


        
        const res=await axios.delete(`http://localhost:8080/api/users/email/${email}`)
       
         // Show confirmation message
        setMessage(`User "${registeredUsers[index].username}" deleted from both local and database list.`);
        setTimeout(() => setMessage(''), 3000);
    };



    // Test backend connection
    const testBackendConnection = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/users/health');
            alert(`✅ Backend is running!\n${response.data}`);
        } catch (err) {
            alert('❌ Backend NOT reachable.\n\nMake sure:\n1. Spring Boot is running\n2. On port 8080\n3. No firewall blocking\n\nCommand to start: ./gradlew bootRun');
        }
    };

    return (
        <div className="registration-container">
            <h1>User Registration System</h1>

            {/* Connection Test Button */}
            <button
                onClick={testBackendConnection}
                className="test-btn"
                style={{ marginBottom: '20px' }}
            >
                🔗 Test Backend Connection
            </button>

            <div className="form-section">
                <h2>Register New User</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="Enter email"
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email:</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Enter password"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="submit-btn"
                    >
                        {loading ? 'Registering...' : 'Register User'}
                    </button>
                </form>

                <div className="message-area">
                    {message && (
                        <div className="success-message">
                            ✅ {message}
                            <button onClick={clearMessages} className="clear-btn">×</button>
                        </div>
                    )}

                    {error && (
                        <div className="error-message">
                            ❌ {error}
                            <button onClick={clearMessages} className="clear-btn">×</button>
                        </div>
                    )}
                </div>
            </div>

            <div className="users-section">
                <h2>Registered Users ({registeredUsers.length})</h2>
                <div className="action-buttons">
                    <button onClick={fetchAllUsers} className="refresh-btn">
                        🔄 Refresh List
                    </button>
                    <button
                        onClick={() => setRegisteredUsers([])}
                        className="clear-all-btn"
                    >
                        🗑️ Clear All (Local)
                    </button>
                </div>

                {registeredUsers.length === 0 ? (
                    <p className="no-users">No users registered yet. Register a user to see them here.</p>
                ) : (
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Password</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registeredUsers.map((user,index) => (
                                <tr key={user.email}>
                                    <td>{index + 1}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td>{user.password}</td>
                                    <td>
                                        <button
                                            onClick={() => deleteUser(user.email,index)}
                                            className="delete-btn"
                                            title="Delete from local list"
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            <div className="info-section">
                <h3>How Data Flows:</h3>
                <ol>
                    <li><strong>Frontend (React):</strong> User fills form → Data stored in React state</li>
                    <li><strong>Sending:</strong> Axios converts form data to JSON → Sends HTTP POST request</li>
                    <li><strong>Backend (Spring):</strong> Receives JSON → Spring converts to User object → Validates → Stores in memory list</li>
                    <li><strong>Storage:</strong> Data stored in Java ArrayList (in-memory, resets on restart)</li>
                    <li><strong>Retrieval:</strong> React sends GET request → Spring returns all users as JSON</li>
                </ol>

                <h3>Delete Function Explained:</h3>
                <p>The delete button removes users from the <strong>frontend display only</strong>.
                    To delete from backend, you need to:</p>
                <ol>
                    <li>Create a DELETE endpoint in Spring Boot</li>
                    <li>Update the delete function to call that endpoint</li>
                    <li>Refresh the list after successful deletion</li>
                </ol>

                <p className="note">
                    <strong>Note:</strong> Data is stored in memory (Java ArrayList). It will be lost when server restarts.
                    For permanent storage, you would need to add a database like MySQL.
                </p>
            </div>
        </div>
    );
};

export default RegistrationForm;