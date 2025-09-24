import React from "react";
import { Typography, Row, Col } from "antd";
import { StarOutlined } from "@ant-design/icons";
import heroImage from "../assets/hero.png";

const { Paragraph, Title, Text } = Typography;

export default function Hero() {
  
  const Frame = () => (
  <div
    style={{
      width: "min(90vw, 745px)", 
      height: "auto",
      background:
        "linear-gradient(98deg, rgba(57,159,216,1) 0%, rgba(7,117,180,1) 30%, rgba(0,55,86,1) 99%)",
      padding: "20px",
      boxSizing: "border-box",
      color: "white",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
      <div>
        <Title level={4} style={{ color: "white", margin: 0 }}>
          General
        </Title>
        <Title level={2} style={{ color: "white", margin: 0 }}>
          Project
        </Title>
      </div>

      <div style={{ display: "flex", alignItems: "flex-end", gap: "4px" }}>
        <Title level={1} style={{ color: "white", margin: 0, fontSize: "clamp(32px, 5vw, 48px)" }}>
          25
        </Title>
        <Title level={4} style={{ color: "white", margin: 0, fontSize: "clamp(16px, 2vw, 20px)" }}>
          Years
        </Title>
      </div>

      <div>
        <StarOutlined style={{ color: "white", fontSize: "24px" }} />
      </div>
    </div>

    <div style={{ fontSize: "clamp(12px, 2vw, 14px)", marginTop: "8px", lineHeight: 1.3 }}>
      <Text>As a trusted general project that has been</Text>
      <br />
      <Text>operating for 25 years, our commitment is</Text>
      <br />
      <Text>always to prioritize our client satisfaction</Text>
    </div>

    <div style={{ marginTop: "auto" }}></div>
  </div>
);


  return (
   <section
  style={{
    backgroundColor: "black",
    color: "white",
    padding: "80px 20px",
    paddingBottom: "280px", 
    fontFamily: "Arial, sans-serif",
    position: "relative",
    overflow: "hidden",
  }}
>
  <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
    
    <Row gutter={[32, 32]} align="middle" style={{ marginBottom: "40px" }}>
      <Col xs={24} md={12}>
        <Title style={{ fontSize: "clamp(28px,5vw,48px)", color: "white", textAlign: "left" }}>
          We provide architecture design and construction
        </Title>
        <Paragraph style={{ color: "#ccc", fontSize: "14px", textAlign: "left" }}>
          More than 100 building and housing projects that we have built...
        </Paragraph>
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "#0A72AD",
            color: "white",
            borderRadius: "5px",
            border: "none",
            fontSize: "16px",
            display: "inline-block",
          }}
        >
          Discover more
        </button>
      </Col>
      <Col xs={24} md={12} style={{ textAlign: "right" }}>
        <img src={heroImage} alt="Hero" style={{ maxWidth: "100%", height: "auto" }} />
      </Col>
    </Row>

  
    <Row gutter={[16, 16]} style={{ marginBottom: "20px" }}>
      <Col xs={24} sm={8}>
        <Title style={{ fontSize: "32px", color: "#0A72AD", textAlign: "left" }}>200+</Title>
        <Paragraph style={{ fontSize: "16px", color: "white", fontWeight: 500, textAlign: "left" }}>
          Happy clients
        </Paragraph>
      </Col>
      <Col xs={24} sm={8}>
        <Title style={{ fontSize: "32px", color: "#0A72AD", textAlign: "left" }}>900+</Title>
        <Paragraph style={{ fontSize: "16px", color: "white", fontWeight: 500, textAlign: "left" }}>
          Amazing projects
        </Paragraph>
      </Col>
      <Col xs={24} sm={8}>
        <Title style={{ fontSize: "32px", color: "#0A72AD", textAlign: "left" }}>20+</Title>
        <Paragraph style={{ fontSize: "16px", color: "white", fontWeight: 500, textAlign: "left" }}>
          Awards winning
        </Paragraph>
      </Col>
    </Row>
  </div>

  <div
    style={{
      position: "absolute",
      bottom: "20px",
      right: "20px",
      zIndex: 10,
    }}
  >
    <Frame />
  </div>
</section>
  );
}
