import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ErrorIcon from '@mui/icons-material/Error';
import database  from '../contexts/LocalDatabase';

export default function Signup() {
    const emailRef = useRef();
    const passwordRef = useRef();
    const confirmPasswordRef = useRef();
    const { signup } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState('user'); // default to "user"
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        if (passwordRef.current.value !== confirmPasswordRef.current.value) {
            return setError('The passwords do not match');
        }

        try {
            setError('');
            setLoading(true);

            const userCredential = await signup(
                emailRef.current.value,
                passwordRef.current.value
            );

            const userId = userCredential.user.uid;

            // Store role in LocalDatabase
            database.saveUser(userId, { email: emailRef.current.value, role })

            navigate('/');
        } catch (err) {
            setError('Account creation failed: ' + err.message);
        }
        setLoading(false);
    }

    return (
        <Container>
            <RegisterContainer>
                <h3>Signup</h3>
                <hr />

                {error && (
                    <ErrorComponent>
                        <ErrorIcon className="error_icon" />
                        {error}
                    </ErrorComponent>
                )}

                <form onSubmit={handleSubmit}>
                    <Email>
                        <label htmlFor="email">Email Address</label>
                        <input id="email" type="email" ref={emailRef} required />
                    </Email>
                    <Password>
                        <label htmlFor="password">Password</label>
                        <input id="password" type="password" ref={passwordRef} required />
                    </Password>
                    <ConfirmPassword>
                        <label htmlFor="confirm_password">Confirm Password</label>
                        <input
                            id="confirm_password"
                            type="password"
                            ref={confirmPasswordRef}
                            required
                        />
                    </ConfirmPassword>

                    <Submit>
                        <button disabled={loading} type="submit">
                            Sign Up
                        </button>
                    </Submit>
                </form>
                <LoginText>
                    <h6>
                        Already Have an Account? <Link to="/login">Login</Link>
                    </h6>
                </LoginText>
            </RegisterContainer>
        </Container>
    );
}

// Styled components remain same as your code, except adding RoleSelect:
const Container = styled.div`
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
`;
const ErrorComponent = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    color: red;
    font-weight: bold;
    background-color: #ffc1c1;
    margin: 0 11%;

    .error_icon {
        transform: scale(0.8);
    }
`;
const RegisterContainer = styled.div`
    width: 450px;
    margin: auto;
    padding: 50px 0;
    border-radius: 15px;
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;

    h3 {
        text-align: center;
        margin-bottom: 10px;
        font-size: 24px;
    }

    hr {
        margin: 0 11%;
    }

    form {
        margin: 15px;

        input,
        select {
            width: 250px;
            margin-right: 10px;
            font-size: 15px;
            cursor: text;
            border: none;
            border-bottom: 1px solid grey;
            :focus {
                outline: none;
            }
        }
        label {
            display: flex;
            align-items: center;
            margin-left: 10px;
        }
    }
`;
const Email = styled.div`
    display: flex;
    justify-content: space-between;
    padding-top: 20px;
    height: 30px;
`;
const Password = styled.div`
    display: flex;
    justify-content: space-between;
    padding-top: 20px;
    height: 30px;
`;
const ConfirmPassword = styled.div`
    display: flex;
    justify-content: space-between;
    padding-top: 20px;
    height: 30px;
`;
const RoleSelect = styled.div`
    display: flex;
    justify-content: space-between;
    padding-top: 20px;
    height: 30px;
`;
const Submit = styled.div`
    text-align: center;
    margin: 20px 10px 0 10px;
    padding: 20px 0 5px 0;
    height: 30px;
    button {
        height: 30px;
        padding: 0;
        margin-bottom: 5px;
        background: transparent;
        border: 1px solid blue;
        border-radius: 4px;
        width: 100%;
        cursor: pointer;
    }
`;
const LoginText = styled.div`
    text-align: center;
    font-size: 17px;
    h6 {
        a {
            text-decoration: underline;
            cursor: pointer;
        }
    }
`;
