//our services component
import React from 'react';
import { Row, Col, Typography,Button } from 'antd';
const { Title, Paragraph } = Typography;
export default function Services() {
    return (
         <section id="services" style={{ padding: '50px 50px', backgroundColor: '#f0f2f5' }}>
            <div className="container">
                <Row gutter={[32,32]} align="middle">
                    <Col xs={24} md={12}>
                    <Title level={1}>Our Excellent Services</Title>
                    
                    </Col>
                    <Col xs={24} md={12}>
                    <Paragraph type="secondary" style={{textAlign:'justify'}}>Check out our best service you can possibly orders in building
                    your company and don't forget to ask via our email or our
                    customer service if you are interested in using our services</Paragraph>
                    </Col>
                </Row>

            </div>
            </section>
    );
}