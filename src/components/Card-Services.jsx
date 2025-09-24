
import React from 'react';
import { Card, Row, Col, Typography, Button } from 'antd';
import service1 from '../assets/Service1.png';  
import service2 from '../assets/Service2.png';
import service3 from '../assets/Service3.png';
const { Title, Paragraph } = Typography;
export default function CardServices() {
    const services = [
        {
            title: 'Industrial',
            description: 'Industrial development is our main line of business. We do Factory Construction, Warehouse and others',
            image: service1,
        },
        {
            title: 'Commercial',
            description: 'Our expert team ensures your project is completed on time and within budget.',
            image: service2,
        },      
        {
            title: 'Residential',
            description: 'Transform your space with our creative and functional interior design solutions.',
            image: service3,
        },
    ];
    return (
        <section id="services" style={{ padding: '40px 90px', backgroundColor: '#f0f2f5' }}>
            <div className='container'>
                <Row gutter={[32, 32]} justify="center">
                    {services.map((service, index) => (
                        <Col xs={24} sm={12} md={8} key={index}>
                            <Card
                                hoverable
                                cover={<img alt={service.title} src={service.image} />}
                                style={{ borderRadius: '1px',height:'100%',backgroundColor: '#f0f2f5' }}
                            >
                                <Title level={3}style={{color:'#242527',fontSize:'28px',fontWeight:500,textAlign:'left'}}>{service.title}</Title>
                                <Paragraph style={{color:'#C4C4C4',fontSize:'18px',fontWeight:300,textAlign:'left'}}>{service.description}</Paragraph>
                                
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </section>
    );
}