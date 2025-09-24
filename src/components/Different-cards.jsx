//4 cards with icon on top and title and description below it
import React from 'react';
import { Card, Row, Col, Typography } from 'antd';
import { HomeOutlined, TeamOutlined, SafetyCertificateOutlined, DollarCircleOutlined } from '@ant-design/icons';  
const { Title, Paragraph } = Typography;
export default function DifferentCards() {
    const features = [
        {
            title: 'Experienced',
            description: 'Our experience of 25 years of building and making achievements in the world of development',
            icon: <HomeOutlined style={{ fontSize: '24px', color: '#0A72AD',textAlign:'left' }} />,
        },
        {
            title: 'competitive price',
            description: 'Our experienced agents are here to guide you through every step of the process.',
            icon: <TeamOutlined style={{ fontSize: '24px', color: '#0A72AD' ,textAlign:'left'}} />,
        },
        {
            title: 'On Time',
            description: 'Join thousands of satisfied clients who have found their dream homes with us.',
            icon: <SafetyCertificateOutlined style={{ fontSize: '24px', color: '#0A72AD' ,textAlign:'left'}} />,
        },
        {
            title: 'Best Materials',
            description: 'We provide competitive pricing to ensure you get the best value for your investment.',
            icon: <DollarCircleOutlined style={{ fontSize: '24px', color: '#0A72AD' ,textAlign:'left'}} />,
        },  
    ];
    return (
        <section id="features" style={{ padding: '40px 90px',  }}>
            <div className='container'>
                <Row gutter={[32, 32]} justify="center">
                    {features.map((feature, index) => (
                        <Col xs={24} sm={12} md={6} key={index}>
                            <Card
                                hoverable
                                style={{ borderRadius: '1px',height:'100%',}}
                            >
                                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                                    {feature.icon}
                                </div>
                                <Title level={3}style={{color:'#242527',fontSize:'28px',fontWeight:500,textAlign:'left'}}>{feature.title}</Title>
                                <Paragraph style={{color:'#C4C4C4',fontSize:'18px',fontWeight:300,textAlign:'left'}}>{feature.description}</Paragraph>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>
        </section>
    );
}