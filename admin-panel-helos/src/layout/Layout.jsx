import React, { useState } from "react";
import { Layout } from "antd";
import Sidebar from "./sidebar/Sidebar";
import AppFooter from "./footer/Footer";
import AppHeader from "./header/Header";
import { Outlet } from "react-router-dom";
import image from '../assets/Images/background.png'
const { Header, Content, Footer, Sider } = Layout;

const AppLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Layout
      style={{
        minHeight: "100vh",
        backgroundImage:{image}
      }}
    >
      <Layout>
        <Sider
          style={{

            padding: 0,
          }}
          // collapsible
          // collapsed={collapsed}
          // onCollapse={(value) => setCollapsed(value)}
        >
          <Sidebar />
        </Sider>
      <Header
        style={{
          padding: 0, 
          width:'100%',
        }}
      >
        <AppHeader />
      </Header>
      
        <Layout>
          <Content
            style={{
              margin: "0 1rem",
            }}
          >
            <div id="detail">
              <Outlet />
            </div>
          </Content>
          <Footer style={{ padding: 0, textAlign: "center" }}>
            <AppFooter />
          </Footer>
        </Layout>
      </Layout>
    </Layout>
  );
};
export default AppLayout;
