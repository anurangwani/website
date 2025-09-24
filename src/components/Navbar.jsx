import React,{useState} from 'react';
import { Typography } from 'antd'
import './Navbar.css'; 
import { MenuOutlined } from "@ant-design/icons";
import { Layout, Button, Drawer, Menu, Grid } from "antd";

 
export default function Navbar() {
  const screens = Grid.useBreakpoint();
  const [open, setOpen] = useState(false);

  const menuItems = [
    { key: 1, label: <a href="#home">Home</a> },
    { key: 2, label: <a href="#about">About</a> },
    { key: 3, label: <a href="#services">Services</a> },
    { key: 4, label: <a href="#team">Find a team</a> },
    { key: 5, label: <a href="#articles">Articles</a> },
    { key: 6, label: <a href="#portfolio">Portfolio</a> },
    { key: 7, label: <a href="#contact">Contact Us</a> },
  ];

  return (
    <div>
      {screens.md ? (
        // Desktop Navbar
        <nav className="navbar">
          <div className="navbar-logo">
            <a href="/">general</a>
          </div>
          <div className="navbar-links">
            <a href="/">Home</a>
            <a href="/services">Services</a>
            <a href="/team">Find a team</a>
          </div>
          <div className="navbar-links">
            <a href="/about">About</a>
            <a href="/articles">Articles</a>
            <a href="/portfolio">Portfolio</a>
            <a href="/contact">Contact Us</a>
          </div>
        </nav>
      ) : (
        // Mobile Navbar
        <div
          style={{
            display: "flex",
            justifyContent: "space-between", 
            alignItems: "center",
            padding: "10px 20px",
            borderBottom: "1px solid #eee",
          }}
        >
          <div style={{ fontWeight: "bold", fontSize: "20px" }}>general</div>
          <Button
            type="text"
            icon={<MenuOutlined />}
            style={{ color: "black" }}
            onClick={() => setOpen(true)}
          />
          <Drawer
            title="Menu"
            placement="right"
            onClose={() => setOpen(false)}
            open={open}
          >
            <Menu mode="vertical" items={menuItems} />
          </Drawer>
        </div>
      )}
    </div>
  );
}
