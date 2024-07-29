import { Layout } from "antd";
import Header from "./header/Header";
import Sidebar from "./sidebar/Sidebar";
import "../../src/styles/css/layout.scss";
import Footer from "./footer/Footer";

const { Content } = Layout;

const AppLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Layout style={{ minHeight: "100vh", background: "transparent" }}>
        {/* Sidebar */}
        <Layout.Sider
          theme="light"
          width={220}
          style={{ height: "100%", left: 0, background: "transparent" }}
          className="sidebar-layout"
        >
          <Sidebar />
        </Layout.Sider>

        {/* Main Layout */}
        <Layout style={{ background: "transparent" }}>
          {/* Header */}
          <Header />

          {/* Main Content */}
          <Content style={{ overflow: "initial", background: "transparent" }}>
            {" "}
            {/* Adjust margin to account for sidebar */}
            {children}
          </Content>
          <Footer/>
        </Layout>
      </Layout>
    </div>
  );
};

export default AppLayout;
