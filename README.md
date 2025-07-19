### Step 1: Set Up Your React Project

1. **Install Node.js and npm**: Ensure you have Node.js and npm installed on your machine. You can download it from [Node.js official website](https://nodejs.org/).

2. **Create a New React App**:
   Open your terminal and run the following command to create a new React application using Create React App:

   ```bash
   npx create-react-app my-app
   cd my-app
   ```

3. **Install Axios**: Axios will be used to make HTTP requests to your Spring Boot backend.

   ```bash
   npm install axios
   ```

### Step 2: Set Up Basic Project Structure

1. **Create Folders**: Inside the `src` directory, create folders for components, services, and pages.

   ```bash
   mkdir src/components src/services src/pages
   ```

2. **Create Basic Components**: Create components for login, registration, profile, and email verification.

   ```bash
   touch src/components/Login.js src/components/Register.js src/components/Profile.js src/components/EmailVerification.js
   ```

### Step 3: Create Services for API Calls

Create a service file to handle API calls to your Spring Boot backend.

1. **Create an API Service**: Create a file named `apiService.js` in the `src/services` directory.

   ```javascript
   // src/services/apiService.js
   import axios from 'axios';

   const API_URL = 'http://localhost:8080/api'; // Change this to your Spring Boot API URL

   const register = (userData) => {
       return axios.post(`${API_URL}/register`, userData);
   };

   const login = (credentials) => {
       return axios.post(`${API_URL}/login`, credentials);
   };

   const verifyEmail = (token) => {
       return axios.get(`${API_URL}/verify-email?token=${token}`);
   };

   const getProfile = (token) => {
       return axios.get(`${API_URL}/profile`, {
           headers: { Authorization: `Bearer ${token}` }
       });
   };

   export default {
       register,
       login,
       verifyEmail,
       getProfile,
   };
   ```

### Step 4: Implement Authentication Logic

1. **Login Component**: Implement the login functionality.

   ```javascript
   // src/components/Login.js
   import React, { useState } from 'react';
   import apiService from '../services/apiService';

   const Login = () => {
       const [email, setEmail] = useState('');
       const [password, setPassword] = useState('');

       const handleLogin = async (e) => {
           e.preventDefault();
           try {
               const response = await apiService.login({ email, password });
               // Handle successful login (e.g., save token, redirect)
           } catch (error) {
               console.error('Login failed', error);
           }
       };

       return (
           <form onSubmit={handleLogin}>
               <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
               <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
               <button type="submit">Login</button>
           </form>
       );
   };

   export default Login;
   ```

2. **Register Component**: Implement the registration functionality.

   ```javascript
   // src/components/Register.js
   import React, { useState } from 'react';
   import apiService from '../services/apiService';

   const Register = () => {
       const [email, setEmail] = useState('');
       const [password, setPassword] = useState('');

       const handleRegister = async (e) => {
           e.preventDefault();
           try {
               await apiService.register({ email, password });
               // Handle successful registration (e.g., redirect to login)
           } catch (error) {
               console.error('Registration failed', error);
           }
       };

       return (
           <form onSubmit={handleRegister}>
               <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
               <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
               <button type="submit">Register</button>
           </form>
       );
   };

   export default Register;
   ```

3. **Profile Component**: Fetch and display user profile information.

   ```javascript
   // src/components/Profile.js
   import React, { useEffect, useState } from 'react';
   import apiService from '../services/apiService';

   const Profile = ({ token }) => {
       const [profile, setProfile] = useState(null);

       useEffect(() => {
           const fetchProfile = async () => {
               try {
                   const response = await apiService.getProfile(token);
                   setProfile(response.data);
               } catch (error) {
                   console.error('Failed to fetch profile', error);
               }
           };

           fetchProfile();
       }, [token]);

       if (!profile) return <div>Loading...</div>;

       return (
           <div>
               <h1>Profile</h1>
               <p>Email: {profile.email}</p>
               {/* Add more profile fields as needed */}
           </div>
       );
   };

   export default Profile;
   ```

### Step 5: Set Up Routing

1. **Install React Router**:

   ```bash
   npm install react-router-dom
   ```

2. **Set Up Routes**: Modify `src/App.js` to include routing.

   ```javascript
   // src/App.js
   import React from 'react';
   import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
   import Login from './components/Login';
   import Register from './components/Register';
   import Profile from './components/Profile';

   const App = () => {
       return (
           <Router>
               <Switch>
                   <Route path="/login" component={Login} />
                   <Route path="/register" component={Register} />
                   <Route path="/profile" component={Profile} />
                   {/* Add more routes as needed */}
               </Switch>
           </Router>
       );
   };

   export default App;
   ```

### Step 6: Handle Email Verification

1. **Email Verification Component**: Create a component to handle email verification.

   ```javascript
   // src/components/EmailVerification.js
   import React, { useEffect } from 'react';
   import { useParams } from 'react-router-dom';
   import apiService from '../services/apiService';

   const EmailVerification = () => {
       const { token } = useParams();

       useEffect(() => {
           const verifyEmail = async () => {
               try {
                   await apiService.verifyEmail(token);
                   // Handle successful verification (e.g., redirect to login)
               } catch (error) {
                   console.error('Email verification failed', error);
               }
           };

           verifyEmail();
       }, [token]);

       return <div>Verifying your email...</div>;
   };

   export default EmailVerification;
   ```

### Step 7: Run Your React Application

1. **Start the React App**:

   ```bash
   npm start
   ```

2. **Access Your Application**: Open your browser and navigate to `http://localhost:3000` to see your React application in action.

### Step 8: Connect to Spring Boot Backend

Ensure your Spring Boot backend is running and accessible at the specified API URL. You may need to adjust CORS settings in your Spring Boot application to allow requests from your React app.

### Conclusion

You now have a basic React application that integrates with a Spring Boot backend for user authentication, email verification, and profile management. You can expand upon this foundation by adding features like password reset, user roles, and more. Make sure to handle errors and edge cases appropriately in a production application.