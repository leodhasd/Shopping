
import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import { Button } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {

  const navigate = useNavigate();

  const [User, setUser] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...User,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/register',
        User
      );

      alert(res.data.message);

    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        'http://localhost:5000/login',
        User
      );

      alert(res.data.message);

      if (res.data.success) {
        sessionStorage.setItem("username", res.data.username);
        navigate('/home');
      }

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Paper elevation={20} style={{
      margin: '25%',
      marginTop: '5%',
      borderRadius: '25px',
      padding: '15px'
    }}>

      <h1 style={{ marginTop: '2%' }}>Login</h1>

      <div>

        <TextField
          style={{ marginBottom: '2%' }}
          label='User Name'
          name='username'
          value={User.username}
          onChange={handleChange}
        /><br/>

        <TextField
          style={{ marginBottom: '2%' }}
          type='email'
          label='Email'
          name='email'
          value={User.email}
          onChange={handleChange}
        /><br/>

        <TextField
          style={{ marginBottom: '2%' }}
          type='password'
          label='Password'
          name='password'
          value={User.password}
          onChange={handleChange}
        /><br/>

        <Button
          onClick={handleLogin}
          style={{ marginBottom: '5%', marginRight: '10px' }}
          variant='contained'
        >
          Login
        </Button>

        <Button
          onClick={handleRegister}
          style={{ marginBottom: '5%' }}
          variant='outlined'
        >
          Create Account
        </Button>

      </div>

    </Paper>
  )
}

export default Login
