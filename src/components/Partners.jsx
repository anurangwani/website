//Our partners section
import React from 'react';
import { Row, Col } from 'antd';
import brand1 from "../assets/adhimix.png";
import brand2 from "../assets/adira.png";
import brand3 from "../assets/holcim.png";
import brand4 from "../assets/mnc.png";
import brand5 from "../assets/telkomsel.png";

export default function Partners() {
    return (
        <section id="partners" style={{ padding: '50px 20px', backgroundColor: '#f9f9f9' }}>
            <div className="container">
                <Row gutter={[32, 32]} justify="center" align="middle">
                    <Col xs={12} sm={8} md={6} lg={4}>
                        <img
                            style={{ width: "80px", height: "auto", display: "block", margin: "0 auto" }}
                            alt="Clients logos"
                            src={brand1}
                        />
                    </Col>
                    <Col xs={12} sm={8} md={6} lg={4}>
                        <img
                            style={{ width: "80px", height: "auto", display: "block", margin: "0 auto" }}
                            alt="Clients logos"
                            src={brand2}   
                        />
                    </Col>
                    <Col xs={12} sm={8} md={6} lg={4}>
                        <img
                            style={{ width: "80px", height: "auto", display: "block", margin: "0 auto" }}
                            alt="Clients logos"
                            src={brand3}
                        />
                    </Col>
                    <Col xs={12} sm={8} md={6} lg={4}>
                        <img
                            style={{ width: "80px", height: "auto", display: "block", margin: "0 auto" }}
                            alt="Clients logos"
                            src={brand4}
                        />
                    </Col>
                    <Col xs={12} sm={8} md={6} lg={4}>
                        <img
                            style={{ width: "80px", height: "auto", display: "block", margin: "0 auto" }}
                            alt="Clients logos" 
                            src={brand5}
                        />
                    </Col>
                    </Row>
            </div>
        </section>
    );
}