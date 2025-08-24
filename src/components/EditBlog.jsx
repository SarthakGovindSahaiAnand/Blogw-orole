import React, { useState, useRef } from 'react'
import styled from 'styled-components'
import Header from './Header'
import { useNavigate } from "react-router-dom"
import JoditEditor from 'jodit-react'
import database from '../contexts/LocalDatabase'
import { useAuth } from '../contexts/AuthContext'

export default function EditBlog() {
    const blogRetrieved = localStorage.getItem('blog')
    const blogToEdit = JSON.parse(blogRetrieved)

    const [heading, setHeading] = useState(blogToEdit.heading || "")
    const [subHeading, setSubHeading] = useState(blogToEdit.subHeading || "")
    const [blog, setBlog] = useState(blogToEdit.blog || "")

    const headingRef = useRef()
    const subHeadingRef = useRef()

    const navigate = useNavigate()
    const { currentUser } = useAuth()

    const config = {
        readonly: false
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const today = new Date()
        const date = today.getDate() + '/' + (today.getMonth() + 1) + '/' + (today.getFullYear())
        const username = currentUser.displayName || currentUser.email

        const data = {
            blogId: blogToEdit.blogId,
            postedByUid: currentUser.uid,
            postedByName: username,
            postedByProfilePic: currentUser.photoURL,
            heading: heading,
            subHeading: subHeading,
            blog: blog,
            datePosted: date
        }

        try {
            database.updateBlog(blogToEdit.blogId, data)
            console.log("Updated blog successfully")
            alert("Article Updated Successfully")
            navigate('/myblogs')
        } catch (e) {
            console.error(e)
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
                            defaultValue={heading} 
                            ref={headingRef} 
                            onChange={() => setHeading(headingRef.current.value)} 
                            required 
                        />
                    </TitleInput>

                    <SubTitleInput>
                        <input 
                            type="text" 
                            defaultValue={subHeading} 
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
