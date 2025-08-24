import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import Header from './Header'
import JoditEditor from 'jodit-react'
import database from '../contexts/LocalDatabase';
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from "react-router-dom";

export default function CreatePost() {
    const [heading, setHeading] = useState("")
    const [subHeading, setSubHeading] = useState("")
    const [blog, setBlog] = useState("")

    const headingRef = useRef()
    const subHeadingRef = useRef()

    const navigate = useNavigate();
    const { currentUser } = useAuth()

    const config = {
        readonly: false
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const today = new Date()
        const date = today.getDate() + '/' + (today.getMonth() + 1) + '/' + (today.getFullYear())
        const time = today.getTime().toString()

        const data = {
            blogId: time,
            postedByUid: currentUser.uid,
            postedByName: currentUser.displayName || currentUser.email,
            postedByEmail: currentUser.email,
            postedByProfilePic: currentUser.photoURL,
            heading: headingRef.current.value,
            subHeading: subHeadingRef.current.value,
            blog: blog,   // now from state, updated by JoditEditor
            datePosted: date
        }

        try {
            database.saveBlog(data)
            console.log("Uploaded blog to storage successfully")
            alert("Article Posted Successfully")
            navigate('/')
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <Container>
            <Header />

            <WritePostContainer>
                <form onSubmit={handleSubmit}>
                    <TitleInput>
                        <input 
                            type="text" 
                            placeholder="Blog Title" 
                            ref={headingRef} 
                            onChange={() => setHeading(headingRef.current.value)} 
                            required 
                        />
                    </TitleInput>

                    <SubTitleInput>
                        <input 
                            type="text" 
                            placeholder="Blog SubTitle / Description" 
                            ref={subHeadingRef} 
                            onChange={() => setSubHeading(subHeadingRef.current.value)} 
                            required 
                        />
                    </SubTitleInput>

                    <BlogContent>
                        <JoditEditor
                            value={blog}
                            config={config}
                            onBlur={newContent => setBlog(newContent)} 
                        />
                    </BlogContent>

                    <PostButton>
                        <input className="submit" type="submit" value="Submit" />
                    </PostButton>
                </form>
            </WritePostContainer>
        </Container>
    )
}

const Container = styled.div``

const WritePostContainer = styled.div`
    border: 1px solid grey;
    margin: 30px;
    padding: 30px;
`
const TitleInput = styled.div`
    margin-bottom: 10px;
    input{
        width: 60%;
        font-size: 24px;
        padding: 5px;
        font-weight: bold;
        :focus{ outline: none; }
    }
`
const SubTitleInput = styled.div`
    display: flex;
    input{
        width: 100%;
        font-size: 18px;
        :focus{ outline: none; }
    }
`
const BlogContent = styled.div`
    overflow-y: scroll;
    display: flex;
    padding: 30px;
    ::-webkit-scrollbar{ display: none; }
`
const PostButton = styled.div`
    margin-top: 20px;
    text-align: center;
`
