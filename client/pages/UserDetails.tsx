import React from 'react';
import {
  Card,
  Avatar,
  Typography,
  Descriptions,
  Button,
  Space,
  Tag,
  Spin,
  Alert,
  Row,
  Col,
  Divider,
} from 'antd';
import {
  ArrowLeftOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  HomeOutlined,
  BankOutlined,
  IdcardOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { usersService } from '../services/usersService';
import DashboardLayout from '../components/DashboardLayout';

const { Title, Text } = Typography;

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user', id],
    queryFn: () => usersService.getUserById(Number(id)),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <Spin size="large" />
        </div>
      </DashboardLayout>
    );
  }

  if (error || !user) {
    return (
      <DashboardLayout>
        <Alert
          message="Erro ao carregar usuário"
          description="Não foi possível carregar as informações do usuário."
          type="error"
          showIcon
          action={
            <Button onClick={() => navigate('/dashboard')}>
              Voltar ao Dashboard
            </Button>
          }
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/dashboard')}
              className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Voltar
            </Button>
            <Title level={2} className="mb-0">
              Detalhes do Usuário
            </Title>
          </div>
        </div>

        <Row gutter={[24, 24]}>
          {/* Profile Card */}
          <Col xs={24} lg={8}>
            <Card className="text-center">
              <Space direction="vertical" size="large" className="w-full">
                <Avatar
                  src={user.image}
                  icon={<UserOutlined />}
                  size={120}
                  className="mx-auto"
                />
                <div>
                  <Title level={3} className="mb-1">
                    {user.firstName} {user.lastName}
                  </Title>
                  <Text type="secondary" className="text-lg">
                    @{user.username}
                  </Text>
                  <div className="mt-2">
                    <Tag color="blue" className="text-sm">
                      {user.role || 'user'}
                    </Tag>
                  </div>
                </div>
                <Space className="w-full justify-center">
                  <Button
                    type="primary"
                    icon={<MailOutlined />}
                    href={`mailto:${user.email}`}
                  >
                    Enviar Email
                  </Button>
                  <Button
                    icon={<PhoneOutlined />}
                    href={`tel:${user.phone}`}
                  >
                    Ligar
                  </Button>
                </Space>
              </Space>
            </Card>
          </Col>

          {/* Details Cards */}
          <Col xs={24} lg={16}>
            <Space direction="vertical" size="large" className="w-full">
              {/* Personal Information */}
              <Card title={
                <Space>
                  <UserOutlined />
                  <span>Informações Pessoais</span>
                </Space>
              }>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                  <Descriptions.Item label="Nome Completo">
                    {user.firstName} {user.lastName}
                  </Descriptions.Item>
                  <Descriptions.Item label="Nome de Solteira">
                    {user.maidenName || 'N/A'}
                  </Descriptions.Item>
                  <Descriptions.Item label="Idade">
                    {user.age} anos
                  </Descriptions.Item>
                  <Descriptions.Item label="Gênero">
                    <Tag color={user.gender === 'male' ? 'blue' : 'pink'}>
                      {user.gender === 'male' ? 'Masculino' : 'Feminino'}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Data de Nascimento">
                    {new Date(user.birthDate).toLocaleDateString('pt-BR')}
                  </Descriptions.Item>
                  <Descriptions.Item label="Tipo Sanguíneo">
                    {user.bloodGroup}
                  </Descriptions.Item>
                  <Descriptions.Item label="Altura">
                    {user.height} cm
                  </Descriptions.Item>
                  <Descriptions.Item label="Peso">
                    {user.weight} kg
                  </Descriptions.Item>
                  <Descriptions.Item label="Cor dos Olhos">
                    {user.eyeColor}
                  </Descriptions.Item>
                  <Descriptions.Item label="Cabelo">
                    {user.hair.color} - {user.hair.type}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              {/* Contact Information */}
              <Card title={
                <Space>
                  <MailOutlined />
                  <span>Informações de Contato</span>
                </Space>
              }>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                  <Descriptions.Item label="Email">
                    {user.email}
                  </Descriptions.Item>
                  <Descriptions.Item label="Telefone">
                    {user.phone}
                  </Descriptions.Item>
                  <Descriptions.Item label="Endereço" span={2}>
                    {user.address.address}, {user.address.city}, {user.address.state} - {user.address.postalCode}
                  </Descriptions.Item>
                  <Descriptions.Item label="País">
                    {user.address.country}
                  </Descriptions.Item>
                  <Descriptions.Item label="IP">
                    {user.ip}
                  </Descriptions.Item>
                  <Descriptions.Item label="MAC Address">
                    {user.macAddress}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              {/* Professional Information */}
              <Card title={
                <Space>
                  <BankOutlined />
                  <span>Informações Profissionais</span>
                </Space>
              }>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                  <Descriptions.Item label="Empresa">
                    {user.company.name}
                  </Descriptions.Item>
                  <Descriptions.Item label="Departamento">
                    {user.company.department}
                  </Descriptions.Item>
                  <Descriptions.Item label="Cargo">
                    {user.company.title}
                  </Descriptions.Item>
                  <Descriptions.Item label="Universidade">
                    {user.university}
                  </Descriptions.Item>
                  <Descriptions.Item label="Endereço da Empresa" span={2}>
                    {user.company.address.address}, {user.company.address.city}, {user.company.address.state}
                  </Descriptions.Item>
                </Descriptions>
              </Card>

              {/* Financial Information */}
              <Card title={
                <Space>
                  <IdcardOutlined />
                  <span>Informações Financeiras</span>
                </Space>
              }>
                <Descriptions column={{ xs: 1, sm: 2 }} size="small">
                  <Descriptions.Item label="Tipo do Cartão">
                    {user.bank.cardType}
                  </Descriptions.Item>
                  <Descriptions.Item label="Número do Cartão">
                    **** **** **** {user.bank.cardNumber.slice(-4)}
                  </Descriptions.Item>
                  <Descriptions.Item label="Validade">
                    {user.bank.cardExpire}
                  </Descriptions.Item>
                  <Descriptions.Item label="Moeda">
                    {user.bank.currency}
                  </Descriptions.Item>
                  <Descriptions.Item label="IBAN">
                    {user.bank.iban}
                  </Descriptions.Item>
                  <Descriptions.Item label="EIN">
                    {user.ein}
                  </Descriptions.Item>
                  <Descriptions.Item label="SSN">
                    ***-**-{user.ssn.slice(-4)}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            </Space>
          </Col>
        </Row>
      </div>
    </DashboardLayout>
  );
};

export default UserDetails;
