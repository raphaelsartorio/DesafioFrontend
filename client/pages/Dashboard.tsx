import React, { useState } from 'react';
import {
  Table,
  Button,
  Space,
  Input,
  Select,
  Card,
  Typography,
  Avatar,
  Tag,
  Tooltip,
  Modal,
  Pagination,
  Spin,
  App,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { usersService, DummyUser } from '../services/usersService';
import { useAuth } from '../contexts/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import UserFormModal from '../components/UserFormModal';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const Dashboard: React.FC = () => {
  const { user: currentUser } = useAuth();
  const queryClient = useQueryClient();
  const { notification } = App.useApp();

  const [searchText, setSearchText] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedUser, setSelectedUser] = useState<DummyUser | null>(null);

  // Calculate skip value for pagination
  const skip = (currentPage - 1) * pageSize;

  // Fetch users with React Query
  const {
    data: usersData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['users', skip, pageSize, searchText],
    queryFn: () => usersService.getUsers({ skip, limit: pageSize, search: searchText }),
    keepPreviousData: true,
    onError: (error: any) => {
      notification.error({
        message: 'Erro ao carregar usuários',
        description: error.response?.data?.message || 'Não foi possível carregar a lista de usuários.',
      });
    },
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: usersService.deleteUser,
    onSuccess: () => {
      notification.success({
        message: 'Usuário excluído',
        description: 'O usuário foi excluído com sucesso.',
      });
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error: any) => {
      notification.error({
        message: 'Erro ao excluir usuário',
        description: error.response?.data?.message || 'Não foi possível excluir o usuário.',
      });
    },
  });

  const handleSearch = (value: string) => {
    setSearchText(value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  const handleDeleteUser = (userId: number, userName: string) => {
    Modal.confirm({
      title: 'Confirmar Exclusão',
      content: `Tem certeza que deseja excluir o usuário "${userName}"?`,
      okText: 'Sim, excluir',
      cancelText: 'Cancelar',
      okType: 'danger',
      onOk: () => {
        deleteUserMutation.mutate(userId);
      },
    });
  };

  const handleCreateUser = () => {
    setModalMode('create');
    setSelectedUser(null);
    setModalVisible(true);
  };

  const handleEditUser = (user: DummyUser) => {
    setModalMode('edit');
    setSelectedUser(user);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedUser(null);
  };

  const filteredUsers = usersData?.users?.filter((user) => {
    if (currentUser?.role === 'user') {
      return user.role !== 'admin';
    }
    return true;
  }) || [];

  const columns: ColumnsType<DummyUser> = [
    {
      title: 'Avatar',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (image: string, record: DummyUser) => (
        <Avatar src={image} icon={<UserOutlined />} size={40} />
      ),
    },
    {
      title: 'Nome',
      key: 'name',
      render: (_, record: DummyUser) => (
        <div>
          <div className="font-medium">
            {record.firstName} {record.lastName}
          </div>
          <div className="text-gray-500 text-sm">@{record.username}</div>
        </div>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Telefone',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Idade',
      dataIndex: 'age',
      key: 'age',
      width: 80,
    },
    {
      title: 'Gênero',
      dataIndex: 'gender',
      key: 'gender',
      width: 100,
      render: (gender: string) => (
        <Tag color={gender === 'male' ? 'blue' : 'pink'}>
          {gender === 'male' ? 'Masculino' : 'Feminino'}
        </Tag>
      ),
    },
    {
      title: 'Ações',
      key: 'actions',
      width: 150,
      render: (_, record: DummyUser) => (
        <Space size="small">
          <Tooltip title="Ver Detalhes">
            <Link to={`/dashboard/users/${record.id}`}>
              <Button
                type="text"
                icon={<EyeOutlined />}
                size="small"
                className="text-blue-600 hover:text-blue-800"
              />
            </Link>
          </Tooltip>
          
          {currentUser?.role === 'admin' && (
            <>
              <Tooltip title="Editar">
                <Button
                  type="text"
                  icon={<EditOutlined />}
                  size="small"
                  className="text-green-600 hover:text-green-800"
                  onClick={() => handleEditUser(record)}
                />
              </Tooltip>
              
              <Tooltip title="Excluir">
                <Button
                  type="text"
                  icon={<DeleteOutlined />}
                  size="small"
                  className="text-red-600 hover:text-red-800"
                  loading={deleteUserMutation.isLoading}
                  onClick={() => handleDeleteUser(record.id, `${record.firstName} ${record.lastName}`)}
                />
              </Tooltip>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Title level={2} className="mb-1">
              Usuários
            </Title>
            <div className="text-gray-600 dark:text-gray-400">
              Gerencie os usuários do sistema
            </div>
          </div>
          
          {currentUser?.role === 'admin' && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={handleCreateUser}
            >
              Novo Usuário
            </Button>
          )}
        </div>

        <Card>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Search
                placeholder="Buscar usuários..."
                allowClear
                enterButton={<SearchOutlined />}
                size="large"
                onSearch={handleSearch}
                className="max-w-md"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-gray-600 dark:text-gray-400 whitespace-nowrap">
                Itens por página:
              </span>
              <Select
                value={pageSize}
                onChange={handlePageSizeChange}
                size="large"
                className="w-20"
              >
                <Option value={10}>10</Option>
                <Option value={20}>20</Option>
                <Option value={50}>50</Option>
              </Select>
            </div>
          </div>
        </Card>

        <Card>
          {error && (
            <div className="text-red-600 mb-4">
              Erro ao carregar usuários. Tente novamente.
            </div>
          )}
          
          <Table
            columns={columns}
            dataSource={filteredUsers}
            rowKey="id"
            loading={isLoading}
            pagination={false}
            scroll={{ x: 800 }}
            className="dark:bg-gray-800"
          />
          
          <div className="mt-6 flex justify-center">
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={usersData?.total || 0}
              onChange={setCurrentPage}
              showSizeChanger={false}
              showQuickJumper
              showTotal={(total, range) =>
                `${range[0]}-${range[1]} de ${total} usuários`
              }
            />
          </div>
        </Card>

        <UserFormModal
          visible={modalVisible}
          onCancel={handleCloseModal}
          user={selectedUser}
          mode={modalMode}
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
