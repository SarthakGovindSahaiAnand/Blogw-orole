import React, { useRef, useState } from 'react';
import styled from 'styled-components'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext'
import ErrorIcon from '@mui/icons-material/Error';

// Assuming 'database' is correctly imported and initialized from '../firebase'
import database  from '../contexts/LocalDatabase'; 

export default function Login() {

    const emailRef = useRef();
    const passwordRef = useRef();
    // Destructure 'login' function from your AuthContext
    const { login } = useAuth(); 
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    // Initialize useNavigate hook
    const navigate = useNavigate(); 
    // You might not need currentUser and logout directly in Login for its core function,
    // but keeping it here if it's used elsewhere in the component's lifecycle.
    const { currentUser, logout } = useAuth(); 

    async function handleSubmit (e){
        e.preventDefault();
        
        try {
            setError('');
            setLoading(true);
            // Call the login function from your AuthContext
            await login(emailRef.current.value, passwordRef.current.value);
            
            // The 'currentUser' might not be immediately updated here after login
            // due to the asynchronous nature of authentication state changes.
            // Consider using onAuthStateChanged in a higher-level component or context.
            console.log(currentUser); 
            
            // Corrected: Use 'navigate' from useNavigate hook
            navigate('/wait'); 

        } catch (err) {
            // Log the actual error for debugging purposes
            console.error("Login failed:", err); 
            setError('Failed to Log In. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    }
    
    return (        
        <Container>
            <RegisterContainer>
                <h3>Log In</h3>
                <hr/>
               
                {/* This code checks if there's an error and displays an error component */}
                {error && 
                    <ErrorComponent>
                        <ErrorIcon className="error_icon"/>
                        {error}
                    </ErrorComponent>
                }

                <form onSubmit={handleSubmit}>
                    <Email>
                        <label htmlFor="email">Email Address</label>
                        <input id="email" type="email" ref={emailRef} required />
                    </Email>
                    <Password>
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" ref={passwordRef} required />
                    </Password>
                   
                    <Submit>
                        <button disabled={loading} type="submit">Log In</button>
                    </Submit>
                </form>
                <ForgotPasswordText>
                    <h6><Link to="/forgot-password">Forgot Password</Link></h6>
                </ForgotPasswordText>
                <SignupText>
                    <h6>Need an Account? <Link to="/signup">Sign Up</Link></h6>
                </SignupText>
            </RegisterContainer>
        </Container>
    );
}

const Container = styled.div`
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
`
const ErrorComponent = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: red;
    font-weight: bold;
    background-color: #ffc1c1;
    margin: 0 11%;
    padding: 10px;
    border-radius: 5px; /* Added for better aesthetics */

    .error_icon{
        transform: scale(0.8);
        margin-right: 5px; /* Added spacing */
    }
`

const RegisterContainer = styled.div`
    width: 450px;
    margin: auto;
    padding: 50px 0;
    border-radius: 15px;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;    

    h3{
        text-align: center;
        margin-bottom: 10px;
        font-size: 24px;
    }

    hr{
        margin: 0 11%;
    }
    
    form{
        margin:  15px;

        input{
            width: 250px;
            margin-right: 10px;
            font-size: 15px;
            cursor: text;
            border: none;
            border-bottom: 1px solid grey;
            padding: 5px; /* Added padding for input */
            :focus{
                outline: none;
            }
        }
        label{
            display: flex;
            align-items: center;
            margin-left: 10px;
            min-width: 100px; /* Added min-width for label alignment */
        }
    }
`
const Email = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center; /* Aligned items vertically */
    padding-top: 20px;
    height: 30px; /* Removed fixed height, let content dictate */
    margin-bottom: 15px; /* Added margin for spacing */
`
const Password = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center; /* Aligned items vertically */
    padding-top: 20px;
    height: 30px; /* Removed fixed height, let content dictate */
    margin-bottom: 15px; /* Added margin for spacing */
`
const Submit = styled.div`
    text-align: center;
    margin: 20px 10px 0 10px;
    padding: 20px 0 5px 0;
    
    button{
        height: 40px; /* Increased button height */
        padding: 0 20px; /* Added padding */
        margin-bottom: 5px;
        background: #007bff; /* Added a distinct background color */
        color: white; /* Changed text color to white */
        border: none; /* Removed border */
        border-radius: 4px;
        width: 100%;
        cursor: pointer;
        font-size: 16px; /* Increased font size */
        transition: background-color 0.3s ease; /* Added transition for hover effect */

        &:hover {
            background-color: #0056b3; /* Darker blue on hover */
        }
        &:disabled {
            background-color: #cccccc; /* Greyed out when disabled */
            cursor: not-allowed;
        }
    }
`
const SignupText = styled.div`
    text-align: center;
    font-size: 14px; /* Slightly reduced font size */
    margin-top: 15px; /* Added margin */
    h6{
        a{
            text-decoration: underline;
            cursor: pointer;
            color: #007bff; /* Made links blue */
            &:hover {
                color: #0056b3; /* Darker blue on hover */
            }
        }
    }
`
const ForgotPasswordText = styled.div`
    text-align: center;
    font-size: 14px; /* Slightly reduced font size */
    margin-top: 10px; /* Added margin */
    h6{
        a{
            text-decoration: underline;
            cursor: pointer;
            color: #007bff; /* Made links blue */
            &:hover {
                color: #0056b3; /* Darker blue on hover */
            }
        }
    }
`
