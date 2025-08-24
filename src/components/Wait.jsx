import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import InMemoryDB from '../contexts/InMemoryDB';

function Wait() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        const existingUser = InMemoryDB.getUser(currentUser.uid);

        const data = {
            uid: currentUser.uid,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            email: currentUser.email,
            emailVerified: currentUser.emailVerified,
            phoneNumber: currentUser.phoneNumber,
            isAnonymous: currentUser.isAnonymous,
            tenantId: currentUser.tenantId,
            isAdmin: existingUser?.isAdmin ?? false,
            isDisabled: existingUser?.isDisabled ?? false
        };

        InMemoryDB.createUser(data.email, data.password, data.role);
        console.log(data) ;
        console.log("User saved to in-memory DB");
        navigate('/'); // prevent looping back to /wait
    }, [currentUser, navigate]);

    return (
        <Container>
            <p>Setting things up, please wait...</p>
        </Container>
    );
}

export default Wait;

const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    font-size: 18px;
    font-weight: bold;
`;
