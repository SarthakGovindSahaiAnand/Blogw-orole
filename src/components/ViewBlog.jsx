import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import Header from './Header';
import JoditEditor from 'jodit-react';

export default function ViewBlog() {
    const [currentBlog, setCurrentBlog] = useState({});
    const blog = localStorage.getItem('blog');
    const config = { readonly: true };

    useEffect(() => {
        setCurrentBlog(JSON.parse(blog));
    }, []);

    return (
        <Container>
            <Header />

            <WritePostContainer>
                <Title>
                    <h2>{currentBlog.heading}</h2>
                </Title>

                <SubTitle>
                    <h4>{currentBlog.subHeading}</h4>
                </SubTitle>

                <BlogContent>
                    <div dangerouslySetInnerHTML={{ __html: currentBlog.blog }} />
                </BlogContent>
            </WritePostContainer>
        </Container>
    );
}

const Container = styled.div``;

const WritePostContainer = styled.div`
    border: 1px solid grey;
    margin: 30px;
    padding: 30px;
`;

const Title = styled.div`
    margin-bottom: 10px;
`;

const SubTitle = styled.div`
    display: flex;
`;

const BlogContent = styled.div`
    overflow-y: scroll;
    display: flex;
    margin-top: 40px;

    ::-webkit-scrollbar {
        display: none;
    }
`;
