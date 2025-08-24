import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import Header from './Header'
import {useNavigate, Link} from 'react-router-dom'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import database from '../contexts/LocalDatabase.jsx';
import { useAuth } from '../contexts/AuthContext'
import SearchIcon from '@mui/icons-material/Search';

function Admin() {
    const [blogs, setBlogs] = useState([])
    const [users, setUsers] = useState([])
    const [isAdmin, setIsAdmin] = useState([])
    const [isDisabled, setDisabled] = useState([])
    const [adminButtonText, setAdminButtonText] = useState("Make Admin")
    const [isUserAdmin, setIsUserAdmin] = useState("")
    
    const [filter, setFilter] = useState("")
    const [filteruser, setUserFilter] = useState("")

    const searchRef = useRef()
    const searchUserRef = useRef()
    const [blogToDeleted, setBlogToDeleted] = useState("")
    const navigate = useNavigate();
    
    const { currentUser } = useAuth()

    // const isUserAdmin = database.ref('/admin/' + currentUser.uid)

    const isAdminUser = currentUser ? database.isAdmin(currentUser.uid) : false

    useEffect(() => {
        const allBlogs = database.getBlogs()
        setBlogs(allBlogs)

        const allUsers = database.getUsers()
        setUsers(allUsers)
        setIsAdmin(database.getAdmins())
        setDisabled(database.getDisabledUsers())


        const value = database.isAdmin(currentUser.uid)
        setIsUserAdmin(value)
        console.log(JSON.stringify(value))

    }, [])

    

    const handleChange = () => {
        setFilter(searchRef.current.value.toLowerCase())
        handleSearch()
    }

    const handleSearch = () => {
        console.log(searchRef.current.value)
        setFilter(searchRef.current.value.toLowerCase())
    }
    const handleUserChange = () => {
        setUserFilter(searchUserRef.current.value.toLowerCase())
        handleUserSearch()
    }

    const handleUserSearch = () => {
        console.log(searchUserRef.current.value)
        setUserFilter(searchUserRef.current.value.toLowerCase())
    }

    return (
        
        <ParentContainer>
            <Header/>
            {
                isUserAdmin || !isDisabled ? 
            
        <Container>
            <Articles>
            <ArticleSearchbar>  
                        <Bar >
                            <form onSubmit={handleSearch}>
                                <SearchIcon type="submit"/>
                                <input type="text" ref={searchRef} onChange={handleChange} placeholder="Search Article by Title..."/> 
                            </form>
                        </Bar> 
                    </ArticleSearchbar>
                
            {filter ? 
                blogs.filter(filteredblog => filteredblog.heading.toLowerCase().includes(filter)).slice(0).reverse().map((blog, key) => (
                    <ArticleCard key={key} 
                    >
                        <ArticleTextDetails>                        
                            <Author>
                                <AuthorProfileAndName>
                                    <AuthorProfilePicture>
                                    {
                                        blog.postedByProfilePic ? 
                                        <img src={blog.postedByProfilePic} alt="" /> :
                                        <AccountCircleIcon className="icon"/>
                                    }
                                        
                                    </AuthorProfilePicture>
                                    <AuthorUserName>
                                    {blog.postedByName ? blog.postedByName : blog.postedByEmail}
                                        <p>{blog.postedByEmail && blog.postedByEmail}</p>
                                    </AuthorUserName>
                                </AuthorProfileAndName>
                                <Buttons>
                                    <p className="delete" onClick={() => {
                                        if(isUserAdmin){
                                        localStorage.setItem('blog', JSON.stringify(blog))

                                        console.log("delete button selected for" + blog.heading + "with ID of" + blog.blogId)
                                        
                                            const dialog = window.confirm("Are you sure you want to delete?")
                                            if(dialog === true){ 
                                                const blogRetrieved = localStorage.getItem('blog')
                                                const blogToDelete = JSON.parse(blogRetrieved)
                                                console.log("yes, i want to delete")
                                                database.deleteBlog(blogToDelete.blogId)
                                                setBlogs(database.getBlogs())
                                                alert("Blog Deleted")
                                                    // console.log(theData)
                                            }
                                            else{
                                                console.log("No, it was by mistake")
                                                // history.push(`/Profile`)
                                                }
                                        }
                                        else{
                                            navigate('/')
                                        }
                                        
                                                
                                                
                                    }}>Delete</p>
                                </Buttons>
                            </Author>

                            <ArticleTitle 
                            onClick={() => {
                                    localStorage.setItem('blog', JSON.stringify(blog))
                                        navigate(`/blog:${blog.blogId}`)
                                }}
                            >
                                {blog.heading}
                            </ArticleTitle>
                                        
                            <ArticleSubTitle>
                                {blog.subHeading}
                            </ArticleSubTitle>

                            <ArticleFooter>
                                <ArticleDatePosted>
                                    <p>{blog.datePosted}</p>
                                </ArticleDatePosted>
                                <ArticleClassTag>
                                    <p>{blog.Bclass}</p>
                                </ArticleClassTag>
                                <ArticleSubjectTag>
                                    <p>{blog.subject}</p>
                                </ArticleSubjectTag>
                                <ArticleTopicTag>
                                    <p>{blog.level}</p>
                                </ArticleTopicTag>
                                
                            </ArticleFooter>
                            
                        </ArticleTextDetails>

                        <ArticlePicture>
                        </ArticlePicture>
                    
                    </ArticleCard>
            
            )
            ) : 
            
                blogs.slice(0).reverse().map((blog, key) => (
                    <ArticleCard key={key} 
                    >
                        <ArticleTextDetails>                        
                            <Author>
                                <AuthorProfileAndName>
                                    <AuthorProfilePicture>
                                    {
                                        blog.postedByProfilePic ? 
                                        <img src={blog.postedByProfilePic} alt="" /> :
                                        <AccountCircleIcon className="icon"/>
                                    }
                                        
                                    </AuthorProfilePicture>
                                    <AuthorUserName>
                                    {blog.postedByName ? blog.postedByName : blog.postedByEmail}
                                        <p>{blog.postedByEmail && blog.postedByEmail}</p>
                                    </AuthorUserName>
                                </AuthorProfileAndName>
                                <Buttons>
                                    <p className="delete" onClick={() => {
                                        if(isUserAdmin){
                                        localStorage.setItem('blog', JSON.stringify(blog))

                                        console.log("delete button selected for" + blog.heading + "with ID of" + blog.blogId)
                                        
                                            const dialog = window.confirm("Are you sure you want to delete?")
                                            if(dialog === true){ 
                                                const blogRetrieved = localStorage.getItem('blog')
                                                const blogToDelete = JSON.parse(blogRetrieved)
                                                console.log("yes, i want to delete")
                                                database.deleteBlog(blogToDelete.blogId)
                                                setBlogs(database.getBlogs())
                                                alert("Blog Deleted")
                                                    // console.log(theData)
                                            }
                                            else{
                                                console.log("No, it was by mistake")
                                                // navigate(`/Profile`)
                                                }
                                        }
                                        else{
                                            navigate('/')
                                        }
                                        
                                                
                                                
                                    }}>Delete</p>
                                </Buttons>
                            </Author>

                            <ArticleTitle 
                            onClick={() => {
                                    localStorage.setItem('blog', JSON.stringify(blog))
                                    navigate(`/blog:${blog.blogId}`)
                                }}
                            >
                                {blog.heading}
                            </ArticleTitle>
                                        
                            <ArticleSubTitle>
                                {blog.subHeading}
                            </ArticleSubTitle>

                            <ArticleFooter>
                                <ArticleDatePosted>
                                    <p>{blog.datePosted}</p>
                                </ArticleDatePosted>
                                <ArticleClassTag>
                                    <p>{blog.Bclass}</p>
                                </ArticleClassTag>
                                <ArticleSubjectTag>
                                    <p>{blog.subject}</p>
                                </ArticleSubjectTag>
                                <ArticleTopicTag>
                                    <p>{blog.level}</p>
                                </ArticleTopicTag>
                                
                            </ArticleFooter>
                            
                        </ArticleTextDetails>

                        <ArticlePicture>
                        </ArticlePicture>
                    
                    </ArticleCard>
            
            )
            )
        }
            </Articles>




            <RightSideBar>
            <div>
                    Admins
                </div>
                
            {
                isAdmin.slice(0).reverse().map((admin, key) => (
            <UserCard>
                
                    
                        <UserDetails>  

                            <UserEmail>
                                {admin.email}
                            </UserEmail>
                            
                            <UserButton>
                                    <p className="delete" onClick={(e) => {
                                        // TODO: #18 Check whether the user is an admin
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(admin))
                                        console.log("disable button selected for" + admin.displayName + "with ID of" + admin.uid)
                                            e.preventDefault()
                                            const admindb = database.isAdmin(admin.uid)
                                                
                                                    const dialog = window.confirm("Are you sure you want to make them an admin?")
                                                    if(admindb){
                                                        if(dialog === true){ 
                                                            console.log("yes, i want to make them Admin")
                                                            database.setAdmin(admin.uid, admin.email, false)
                                                            setIsAdmin(database.getAdmins())
                                                        }
                                                        else{
                                                            console.log("No, it was by mistake")
                                                            }
                                                        }
                                                        else{
                                                            window.reload()
                                                        }
                                                }
                                                else{
                                                    navigate('/')
                                                }
                                               
                                                }
                                    }>Remove Admin
                                    </p>
                                </UserButton>
                        </UserDetails>                   
                    
            </UserCard>
            )
            )
        }
            

            <div>
                    Disabled Users
                </div>
                {
                isDisabled.slice(0).reverse().map((disable, key) => (
            <UserCard>
                
            
                    
                        <UserDetails>

                            
                            {/* <UserEmail>
                                {disable.displayName}
                            </UserEmail> */}
                            <UserEmail>
                                {disable.email}
                            </UserEmail>
                            <Author>
                            
                            
                            <UserButton>

                                    <p className="delete" onClick={(e) => {
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(disable))
                                        console.log("disable button selected for" + disable.displayName + "with ID of" + disable.uid)
                                            e.preventDefault()
                                            const disabledb = database.isDisabled(disable.uid)
                                                
                                                    const dialog = window.confirm("Are you sure you want to make them an admin?")
                                                
                                                    if(dialog === true){ 
                                                        console.log("yes, i want to make them Admin")
    
                                                        database.setDisabled(disable.uid, disable.email, false)
                                                        setDisabled(database.getDisabledUsers())
                                                    }
                                                    else{
                                                        console.log("No, it was by mistake")
                                                        }
                                                }
                                                else{
                                                    navigate('/')
                                                }
                                                
                                                }
                                            
                                    }>Enable
                                    </p>
                                </UserButton>
                                </Author>
                        </UserDetails>                   
                    
            {/* // TODO: To display the isAdmin and isDisabled attributes from their nodes */}
            </UserCard>
            )
            )
        }
            

                <div>
                    All Users
                </div>
                <ArticleSearchbar>  
                        <Bar >
                            <form onSubmit={handleUserSearch}>
                                <SearchIcon type="submit"/>
                                <input type="text" ref={searchUserRef} onChange={handleUserChange} placeholder="Search User by Email..."/> 
                            </form>
                        </Bar> 
                </ArticleSearchbar>
            {filteruser ? 
                users.filter(filteredblog => filteredblog.email.toLowerCase().includes(filteruser)).slice(0).reverse().map((user, key) => (
                    
                    <UserCard key={key}>
                        <UserDetails>         
                        <UserEmail>
                                {user.email}
                            </UserEmail>               
                            <Author>
                                
                                <UserButton>
                                    <p className="delete" onClick={(e) => {
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(user))
                                        console.log("disable button selected for" + user.displayName + "with ID of" + user.uid)
                                            e.preventDefault()
                                                const dialog = window.confirm("Are you sure you want to disable the user?")
                                                if(dialog === true){ 
                                                    console.log("yes, i want to disable the user")
    
                                                    const data = {
                                                        isDisabled: "true",
                                                        uid: user.uid,
                                                        email: user.email,
                                                    }
                                                    database.setDisabled(user.uid, user.email, true)
                                                    setDisabled(database.getDisabledUsers())
                                                    alert("disabled user")
                                                }
                                                else{
                                                    console.log("No, it was by mistake")
                                                    }
                                            }
                                            else{
                                                navigate('/')
                                            }
                                            
                                    }}>Disable</p>

                                    <p className="delete" onClick={(e) => {
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(user))
                                        console.log("disable button selected for" + user.displayName + "with ID of" + user.uid)
                                            e.preventDefault()
                                            const adminExists = database.isAdmin(user.uid)

                                            
                                                const dialog = window.confirm("Are you sure you want to make them an admin?")
                                                
                                                if(dialog === true){ 
                                                    console.log("yes, i want to make them Admin")

                                                    const data = {
                                                        isAdmin: "true",
                                                        uid: user.uid,
                                                        email: user.email,
                                                    }
                                                    database.setAdmin(user.uid, user.email, true)
                                                    setIsAdmin(database.getAdmins())
                                                    alert("Specified user is now Admin")
                                                    setAdminButtonText("Remove Admin")
                                                }
                                                else{
                                                    console.log("No, it was by mistake")
                                                    }
                                            }
                                            else{
                                                window.reload()
                                                navigate('/')
                                            }
                                                
                                                }
                                            
                                    }>Make Admin
                                    </p>
                                </UserButton>
                            </Author>

                                        
                            
                            {/* <UserEmail>
                                {user.displayName}
                            </UserEmail> */}
                            
                        </UserDetails>                   
                    </UserCard>
            // TODO: To display the isAdmin and isDisabled attributes from their nodes
            )
            ) : 
                users.filter(filteredblog => filteredblog.email.toLowerCase().includes(filteruser)).slice(0).reverse().map((user, key) => (
                    
                    <UserCard key={key}>
                        <UserDetails>       
                        <UserEmail>
                                {user.email}
                            </UserEmail>                 
                            <Author>
                                
                                <UserButton>
                                    <p className="delete" onClick={(e) => {
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(user))
                                        console.log("disable button selected for" + user.displayName + "with ID of" + user.uid)
                                            e.preventDefault()
                                                const dialog = window.confirm("Are you sure you want to disable the user?")
                                                if(dialog === true){ 
                                                    console.log("yes, i want to disable the user")
    
                                                    const data = {
                                                        isDisabled: "true",
                                                        uid: user.uid,
                                                        email: user.email,
                                                    }
                                                    database.setDisabled(user.uid, user.email, true)
                                                    setDisabled(database.getDisabledUsers())
                                                    alert("disabled user")
                                                }
                                                else{
                                                    console.log("No, it was by mistake")
                                                    }
                                            }
                                            else{
                                                navigate('/')
                                            }
                                            
                                    }}>Disable</p>

                                    <p className="delete" onClick={(e) => {
                                        if(isUserAdmin){
                                        localStorage.setItem('user', JSON.stringify(user))
                                        console.log("disable button selected for" + user.displayName + "with ID of" + user.uid)
                                            e.preventDefault()
                                            const adminExists = database.isAdmin(user.uid)

                                            
                                                const dialog = window.confirm("Are you sure you want to make them an admin?")
                                                
                                                if(dialog === true){ 
                                                    console.log("yes, i want to make them Admin")

                                                    const data = {
                                                        isAdmin: "true",
                                                        uid: user.uid,
                                                        email: user.email,
                                                    }
                                                    database.setAdmin(user.uid, user.email, true)
                                                    setIsAdmin(database.getAdmins())
                                                    alert("Specified user is now Admin")
                                                    setAdminButtonText("Remove Admin")
                                                }
                                                else{
                                                    console.log("No, it was by mistake")
                                                    }
                                            }
                                            else{
                                                window.reload()
                                                navigate('/')
                                            }
                                                
                                                }
                                            
                                    }>Make Admin
                                    </p>
                                </UserButton>
                            </Author>

                                        
                            
                            {/* <UserEmail>
                                {user.displayName}
                            </UserEmail> */}
                            
                        </UserDetails>                   
                    </UserCard>
            // TODO: To display the isAdmin and isDisabled attributes from their nodes
            )
            )
        }
            </RightSideBar>
        </Container>
        :
        <Error>
                    <Card>
                        <ErrorHeading>
                            <p>Error !</p>
                        </ErrorHeading>
                        <ErrorContent>
                            You dont have Admin rights
                        </ErrorContent>
                        <SignIn>
                            <p> <Link to="/">Redirect to Home</Link></p>
                        </SignIn>
                    </Card>
                </Error>
        
        }
        </ParentContainer>
    )
}

export default Admin


const ParentContainer = styled.div`
    
`

const Container = styled.div`
    height: 80vh;
    padding: 10px 100px;
    display: flex;
    justify-content: space-between;
`
const AdminSectionCard = styled.div`
    /* border: 1px solid black; */
`
const Articles = styled.div`
    width: 70%;
    overflow-y: scroll;
    /* box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 4px 0px inset; */

    ::-webkit-scrollbar{
        display: none;
    }
`
const ArticleSearchbar=styled.div`
        display: flex;
        justify-content: center;
        align-items: center;
    
`
const Bar = styled.div`
    display: flex;
    align-items: center;
    border: 1px solid #0582c3;
    width: 70%;
    padding: 5px;
    border-radius: 15px;
    color: #0582c3;

    form{
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        width: 100%;

        input{
        border: none;
        margin-left: 10px;
        outline: none;
        width: 100%;

        :hover{
            outline: none;
            cursor: text;
        }
    }
}
`
const ArticleCard = styled.div`
    margin: 20px;
    display: flex;
    justify-content: space-between;
    height: 170px;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
`
const ArticleTextDetails = styled.div`
    padding: 20px 20px;
    width: 60%;
    /* border: 1px solid grey; */
`
const Author = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
`
const AuthorProfileAndName = styled.div`
    display: flex;
    align-items: center;
`
const AuthorProfilePicture = styled.div`
    border-radius: 50%;
    overflow: hidden;
    border: 1px solid grey;
    width: 30px;
    height: 30px;
    margin-right: 8px;

    img{
        width: 30px;
        height: 30px;
        border-radius: 50%;
        overflow: hidden;
    }
    .icon{
        width: 30px;
        height: 30px;
        border-radius: 50%;
    }
`
const AuthorUserName = styled.div`
    font-size: 13px;
`

const Buttons = styled.div`
    display: flex;
    /* border: 1px solid grey; */
    width: 17%;
    justify-content: space-between;

    .delete{
            color: red !important;
            
        }

    p{
        border: 1px solid grey;
        padding: 3px;
        font-size: 13px;
        cursor: pointer;

        :hover{
            background-color: lightgrey;
        }

    }
`
const ArticleTitle = styled.div`
    margin-top: 14px;
    font-weight: bold;
    font-size: 24px;
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`
const ArticleSubTitle = styled.div`
    font-size: 14px;

` 
const ArticleFooter = styled.div`
    display: flex;
    font-size: 11px;
    margin-top: 30px;
    width: 100%;
    justify-content: space-around;
    color: grey;

    p{
        padding: 4px;
    }
`
const ArticleDatePosted = styled.div`
    font-size: 11px;
    
    
`
const ArticleClassTag = styled.div`

`
const ArticleSubjectTag = styled.div`

`
const ArticleTopicTag = styled.div`
    width: 30%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`
//END OF ARTICLE TEXT DESCRIPTIONS STYLING
const ArticlePicture = styled.div`
    img{
        height: 100%;
    }
`

const RightSideBar = styled.div`
    width: 40%;
    padding: 15px;
    /* box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; */
    box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 4px 0px inset;
    /* border: 1px solid grey; */
    display: relative;
    overflow-y: scroll;
    box-shadow: rgba(0, 0, 0, 0.06) 0px 2px 4px 0px inset;

    ::-webkit-scrollbar{
        display: none;
    }
`
const UserCard = styled.div`
    margin: 20px;
    display: flex;
    justify-content: space-between;
    /* height: 170px; */
    border-radius: 15px;
    overflow: hidden;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px, rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
`

const UserDetails = styled.div`
    padding: 10px 10px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    /* border: 1px solid grey; */
`
const UserEmail = styled.div`

`
const UserButton = styled.div`
    display: flex;
    /* border: 1px solid grey; */
    /* width: 47%; */
    justify-content: space-between;

    .delete{
            color: red !important;
            margin-right: 10px;
        }

    p{
        border: 1px solid grey;
        padding: 3px;
        font-size: 13px;
        cursor: pointer;

        :hover{
            background-color: lightgrey;
        }

    }
`
const Error = styled.div`
    display: flex ;
    align-items: center;
    justify-content: center;
    height: 100vh;
`
const Card = styled.div`
    box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;    
`
const ErrorHeading = styled.div`
    text-align: center;
    font-size: 37px;
    color: red;
    font-style: bold;
    margin: 40px;
`
const ErrorContent = styled.div`
    padding: 20px;

    b{
        color: grey;
    }

    i{
        color: blue;
    }
`
const SignIn = styled.div`
    text-align: center;
    font-size: 14px;
    text-decoration: underline;
    margin-bottom: 10px;
`