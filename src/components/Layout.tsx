import React from 'react';
import { Layout, theme } from 'antd';
import { Outlet } from 'react-router-dom';
import HeaderMenu from './HeaderMenu'; // Import the new HeaderMenu component

const { Header, Content } = Layout;

const AppLayout: React.FC = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        {/* Removed the logo placeholder for a clean, minimalistic design */}
        <HeaderMenu />
      </Header>
      <Content style={{ margin: '24px 16px 0', overflow: 'initial' }}>
        <div
          style={{
            padding: 24,
            minHeight: 'calc(100vh - 112px)', // Adjust based on header/footer height
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet /> {/* This is where the routed components will be rendered */}
        </div>
      </Content>
      {/* Could add a Footer here if desired */}
    </Layout>
  );
};

export default AppLayout;
