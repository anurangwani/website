//hero section with black background and hero image on top of it but on the right
import React, { useState } from 'react';
import './Hero.css'; // Create a CSS file for styling
import { Typography,Row,Col } from 'antd';
import heroImage from '../assets/hero.png'; // Ensure you have an appropriate image in the assets folder
const { Link,Paragraph,Title } = Typography;
export default function Hero() {
    return(
        <section className="hero-section" style={{ backgroundColor: 'black', color: 'white', padding: '120px 5px', textAlign: 'left',fontFamily:'Arial, sans-serif' }}>
            <div className='container'>
                <Row gutter={[16, 16]} align="middle">
                    <Col xs={24} md={12}>
                        
                            <Title style={{ fontSize: '64px', marginBottom: '20px' ,color:'white'}}>We provide architecture design and construction</Title>
                            <Paragraph style={{ fontSize: '14px', marginBottom: '30px' }}>​More than 100 building and housing projects that we have built. 
                            The building owner chose us over other contractors in Jakarta,
                            because our work is different</Paragraph>
                            <Link to="/properties" className="hero-button" style={{ padding: '10px 20px', backgroundColor: '#0A72AD', color: 'white', borderRadius: '5px', textDecoration: 'none' }}>Discover more</Link>
                        
                    </Col>
                     </Row>
                    <Row gutter={[0,0]} >
                    <Col xs={12} sm={8} md={6} lg={4}>
                    <Title style={{fontSize: '64px', color: '#0A72AD', marginBottom: '20px' }}>200 +</Title>
                    <Paragraph style={{ color: 'white',  marginBottom: '20px', fontWeight:500,fontSize:'20px' }}>Happy client</Paragraph>
                     </Col>
                     <Col xs={12} sm={8} md={6} lg={4}>
                    <Title style={{fontSize: '64px', color: '#0A72AD', marginBottom: '20px' }}>900 +</Title>
                    <Paragraph style={{ color: 'white',  marginBottom: '20px',fontWeight:500,fontSize:'20px' }}>Amazing projects</Paragraph>
                     </Col>
                     <Col xs={12} sm={8} md={6} lg={4}>
                    <Title style={{fontSize: '64px', color: '#0A72AD', marginBottom: '20px' }}>20 +</Title>
                    <Paragraph style={{ color: 'white',  marginBottom: '20px',fontWeight:500,fontSize:'20px' }}>Awards winning</Paragraph>
                     </Col>
                     </Row>
               
            </div>
        </section>
    );
}


