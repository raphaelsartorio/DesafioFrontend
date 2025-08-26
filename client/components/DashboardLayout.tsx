import React from 'react';
import { Layout, Avatar, Button, Switch, Space, Typography, Dropdown, Card } from 'antd';
import {
  LogoutOutlined,
  UserOutlined,
  SunOutlined,
  MoonOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const { Header, Content } = Layout;
const { Text } = Typography;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { themeMode, toggleTheme, isDark } = useTheme();

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Perfil',
      disabled: true,
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Configurações',
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Sair',
      onClick: logout,
      danger: true,
    },
  ];

  return (
    <Layout className="min-h-screen">
      <Header className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700 px-6">
        <div className="flex items-center justify-between h-full">
          {/* Logo/Title */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
              <UserOutlined className="text-white text-lg" />
            </div>
            <div>
              <Text className="text-lg font-bold text-gray-900 dark:text-white">
                Gerenciamento de Usuários
              </Text>
            </div>
          </div>

          {/* User Info and Controls */}
          <div className="flex items-center space-x-4">
            {/* Theme Switch */}
            <div className="flex items-center space-x-2">
              <SunOutlined className="text-gray-600 dark:text-gray-400" />
              <Switch
                checked={isDark}
                onChange={toggleTheme}
                checkedChildren={<MoonOutlined />}
                unCheckedChildren={<SunOutlined />}
                className="bg-gray-300"
              />
              <MoonOutlined className="text-gray-600 dark:text-gray-400" />
            </div>

            {/* User Info */}
            {user && (
              <div className="flex items-center space-x-3">
                <div className="text-right hidden sm:block">
                  <Text className="block text-sm font-medium text-gray-900 dark:text-white">
                    {user.firstName} {user.lastName}
                  </Text>
                  <Text className="block text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {user.role}
                  </Text>
                </div>

                <Dropdown
                  menu={{ items: userMenuItems }}
                  placement="bottomRight"
                  trigger={['click']}
                >
                  <Button
                    type="text"
                    className="flex items-center space-x-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                  >
                    <Avatar
                      src={user.image}
                      icon={<UserOutlined />}
                      size="large"
                      className="border-2 border-gray-300 dark:border-gray-600"
                    />
                  </Button>
                </Dropdown>
              </div>
            )}
          </div>
        </div>
      </Header>

      <Content className="bg-gray-50 dark:bg-gray-900">
        <div className="p-6">
          {children}
        </div>
      </Content>
    </Layout>
  );
};

export default DashboardLayout;
