import React from 'react';
import { Menu } from 'antd';
import { Link } from 'react-router-dom';

const HeaderMenu: React.FC = () => {
  return (
    <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']}>
      <Menu.Item key="1">
        <Link to="/todo">Todo List</Link>
      </Menu.Item>
      <Menu.Item key="2">
        <Link to="/profile">Profile</Link>
      </Menu.Item>
    </Menu>
  );
};

export default HeaderMenu;
