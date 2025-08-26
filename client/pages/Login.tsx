import React, { useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Space, Alert } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LoginRequest } from '@shared/auth';

const { Title, Text } = Typography;

const Login: React.FC = () => {
  const [form] = Form.useForm();
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (values: LoginRequest) => {
    const success = await login(values);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0 rounded-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
              <UserOutlined className="text-2xl text-blue-600 dark:text-blue-400" />
            </div>
            <Title level={2} className="mb-2">
              Sistema de Usuários
            </Title>
            <Text type="secondary">
              Faça login para acessar o painel administrativo
            </Text>
          </div>

          <Form
            form={form}
            name="login"
            size="large"
            onFinish={handleSubmit}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Usuário"
              name="username"
              rules={[
                { required: true, message: 'Por favor, insira seu usuário!' },
                { min: 3, message: 'Usuário deve ter pelo menos 3 caracteres!' },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Digite seu usuário"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              label="Senha"
              name="password"
              rules={[
                { required: true, message: 'Por favor, insira sua senha!' },
                { min: 6, message: 'Senha deve ter pelo menos 6 caracteres!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Digite sua senha"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item className="mb-0">
              <Button
                type="primary"
                htmlType="submit"
                loading={isLoading}
                block
                size="large"
                icon={<LoginOutlined />}
                className="h-12 font-semibold"
              >
                {isLoading ? 'Entrando...' : 'Entrar'}
              </Button>
            </Form.Item>
          </Form>

          <Alert
            message="Credenciais de Teste"
            description={
              <div>
                <p><strong>Admin:</strong> emilys / emilyspass</p>
                <p><strong>User:</strong> michaelw / michaelwpass</p>
              </div>
            }
            type="info"
            showIcon
            className="mb-6"
          />

        </Card>
      </div>
    </div>
  );
};

export default Login;
