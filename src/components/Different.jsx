//our services component
import React from 'react';
import { Row, Col, Typography,Button } from 'antd';
const { Title, Paragraph } = Typography;
export default function Services() {
    return (
         <section id="services" style={{ padding: '50px 90px', backgroundColor: '#f0f2f5' }}>
            <div className="container">
                <Row gutter={[32,32]} align="middle">
                    <Col xs={24} md={12}>
                    <Title level={1} style={{fontSize:'46px',color:'#242527'}}>What Makes Us Different?</Title>
                    
                    </Col>
                    <Col xs={24} md={12}>
                    <Paragraph type="secondary" style={{fontSize:'18px',color:'#C4C4C4'}}>Check out our best service you can possibly orders in building
                    your company and don't forget to ask via our email or our
                    customer service if you are interested in using our services</Paragraph>
                    </Col>
                </Row>

            </div>
            </section>
    );
}