//our services component
import React from 'react';
import { Row, Col, Typography,Button } from 'antd';
import serviceImage from '../assets/Group-16.png';
import {ArrowRightOutlined} from '@ant-design/icons';
const { Title, Paragraph } = Typography;


export default function Services() {
    return (
         <section id="services" style={{ padding: '30px 90px' }}>
            <div className="container">
                <Row gutter={[32,32]} align="middle">
                    <Col xs={24} md={12}>
                    <img src={serviceImage} alt="" />
                    
                    </Col>
                    <Col xs={24} md={12}>
                    <Title level={1} style={{textAlign:'left'}}>Meet and Talk with our best architecture</Title>
                    <Paragraph type="secondary" style={{textAlign:'justify'}}>Check out our best service you can possibly orders in building
                    your company and don't forget to ask via our email or our
                    customer service if you are interested in using our services</Paragraph>
                    <Row gutter={[0,0]} align="middle">
                        <Col xs={12} sm={8} md={6} lg={4}>
                        <Button type="primary" style={{backgroundColor:'#0A72AD',border:'none',padding:'10px 20px',fontSize:'16px',fontWeight:'500'}}>
                            See all team
                        </Button>
                        </Col>
                        <Col xs={12} sm={8} md={6} lg={4}>
                        <Button type="primary" style={{backgroundColor:'white',color:'black',border:'none',padding:'10px 20px',fontSize:'16px',fontWeight:'500'}}>
                            How it works <img src={<ArrowRightOutlined/>} alt="" />
                        </Button>
                        </Col>
                    </Row>
                    </Col>
                    
                </Row>
                
                

            </div>
            </section>
    );
}