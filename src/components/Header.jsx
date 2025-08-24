import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import LogoutIcon from '@mui/icons-material/Logout'
import { Link, useLocation } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext'
import database from '../contexts/LocalDatabase';

function Header(props) {
    const [error, setError] = useState("")
    const { currentUser, logout } = useAuth()
    const navigate = useNavigate();
    const location = useLocation()
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const { pathname } = location
    const splitLocation = pathname.split("/")
    const [userObject, setUserObject] = useState("")
    const [userAdmin, setUserAdmin] = useState("")

    console.log(JSON.stringify(currentUser))
    
    const user = currentUser ? database.getUser(currentUser.uid) : null
    const isAdminUser = currentUser ? database.isAdmin(currentUser.uid) : false
    
    console.log(isAdminUser)
    
    const handleLogout = async () => {
        setError('')
        try {
            await logout()
            navigate('/login')
        } catch {
            setError('Failed to log out')
        }
    }

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen)
    }

    const closeDropdown = () => {
        setIsDropdownOpen(false)
    }
    
    useEffect(() => {
        if (!currentUser) return
        const value = database.getUser(currentUser.uid)
        setUserObject(value)
    }, [])

    useEffect(() => {
        if (!currentUser) return
        const value = database.isAdmin(currentUser.uid)
        setUserAdmin(value)
        console.log(value)
    }, [])

    useEffect(() => {
        if (!currentUser) return
        setUserObject(database.getUser(currentUser.uid))
    }, [])

    console.log("the current user from the realtime database is as below")
    console.log(JSON.stringify(userObject))
    console.log(JSON.stringify(userAdmin))
    console.log(JSON.stringify(userObject))
        
    return (
        <ParentContainer>
            <Container>
                <Logo>
                </Logo>

                <Links>
                    <NavigationLinks>
                        <p className={splitLocation[1] === "" ? "active" : ""}><Link to="/">Home</Link></p>
                        <p className={splitLocation[1] === "create-post" ? "active" : ""}> <Link to="/create-post">Write</Link> </p>
                        <p className={splitLocation[1] === "myblogs" ? "active" : ""}> <Link to="/myblogs">My Blogs</Link> </p>
                        {
                            userAdmin && 
                            <p className={splitLocation[1] === "admin" ? "active" : ""}> <Link to="/admin">Admin</Link> </p>
                        }
                    </NavigationLinks>

                    <Profile>
                        <UserIcon onClick={toggleDropdown}>
                            {
                                currentUser.photoURL ? 
                                <img src={currentUser.photoURL} alt="Profile" /> :
                                <AccountCircleIcon className="icon"/>
                            }
                            {isDropdownOpen && (
                                <DropdownMenu>
                                    <DropdownItem>
                                        <UserName>
                                            <h5>{currentUser.displayName || currentUser.email}</h5>
                                        </UserName>
                                    </DropdownItem>
                                    <DropdownItem>
                                        <UpdateProfileButton>
                                            <Link to="/update-profile" onClick={closeDropdown}>Update Profile</Link>
                                        </UpdateProfileButton>
                                    </DropdownItem>
                                    <DropdownItem>
                                        <LogoutButton onClick={handleLogout}>
                                            <LogoutIcon className="logout-icon" />
                                            <span>Log Out</span>
                                        </LogoutButton>
                                    </DropdownItem>
                                </DropdownMenu>
                            )}
                        </UserIcon>
                    </Profile>
                </Links>
            </Container>
        </ParentContainer>
    )
}

export default Header

const ParentContainer = styled.div`
    /* position: absolute;
    width: 100%;
    height: 60px; */
`
const Container = styled.section`
    height: 60px;
    padding: 5px 100px;
    display: flex;
    justify-content: space-between;
    box-shadow: rgba(136, 165, 191, 0.48) 6px 2px 16px 0px, rgba(255, 255, 255, 0.8) -6px -2px 16px 0px;
`
const Logo = styled.div`
    width: 60px;
    height: 60px; 
    overflow: hidden;
    display: flex;
    border-radius: 15px;

    img{
        width: 100%;
        transform: scale(1.8);
    }
`
const Links = styled.div`
    display: flex;
    width: 40%;
    justify-content: space-between;
`
const NavigationLinks = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 80%;

    a{
        cursor: pointer;
    }

    .active a{
        border-bottom: 1px solid #0582c3;
        color: #0582c3;
    }
`

const Profile = styled.div`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    position: relative;
`
const UserIcon = styled.div`
    margin-left: 5px;
    margin-right: 10px;
    cursor: pointer;
    position: relative;

    .icon{
        width: 35px;
        height: 35px;
        border-radius: 50%;
        color: #0582c3;
    }

    img{
        width: 35px;
        border: 1px solid #0582c3;
        height: 35px;
        border-radius: 50%;
    }
`
const DropdownMenu = styled.div`
    position: absolute;
    top: 45px;
    right: 0;
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    min-width: 200px;
    z-index: 1000;
    padding: 8px 0;
`
const DropdownItem = styled.div`
    padding: 8px 16px;
    
    &:hover {
        background-color: #f5f5f5;
    }
    
    &:not(:last-child) {
        border-bottom: 1px solid #f0f0f0;
    }
`
const UserName = styled.div`
    margin: 5px 0;
    width: 100%;
    display: flex;
    flex-wrap: start;
    overflow: hidden;
    align-items: center;
    justify-content: center;
    
    h5 {
        margin: 0;
        color: #333;
        font-size: 14px;
    }
`
const UpdateProfileButton = styled.div`
    width: 100%;
    margin: 5px 0;
    text-align: center;
    border-bottom: 2px solid #0582c3;

    a {
        color: #0582c3;
        text-decoration: none;
        font-size: 14px;
        
        &:hover {
            color: #0468a3;
        }
    }
`
const LogoutButton = styled.button`
    width: 100%;
    background: transparent;
    border: none;
    color: #dc3545;
    padding: 8px 0;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14px;
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
        background-color: #dc3545;
        color: white;
    }

    .logout-icon {
        font-size: 18px;
    }
`


