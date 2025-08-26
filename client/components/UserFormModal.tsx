import React, { useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  Button,
  Row,
  Col,
  App,
} from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usersService, CreateUserRequest, DummyUser } from '../services/usersService';

const { Option } = Select;

interface UserFormModalProps {
  visible: boolean;
  onCancel: () => void;
  user?: DummyUser | null;
  mode: 'create' | 'edit';
}

const UserFormModal: React.FC<UserFormModalProps> = ({
  visible,
  onCancel,
  user,
  mode,
}) => {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const { message } = App.useApp();

  const createUserMutation = useMutation({
    mutationFn: usersService.createUser,
    onSuccess: (data) => {
      message.success('Usuário criado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      onCancel();
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(
        error.response?.data?.message || 'Erro ao criar usuário'
      );
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateUserRequest> }) =>
      usersService.updateUser(id, data),
    onSuccess: (data) => {
      message.success('Usuário atualizado com sucesso!');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user', data.id] });
      onCancel();
    },
    onError: (error: any) => {
      message.error(
        error.response?.data?.message || 'Erro ao atualizar usuário'
      );
    },
  });

  useEffect(() => {
    if (visible && mode === 'edit' && user) {
      form.setFieldsValue({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        username: user.username,
        age: user.age,
        gender: user.gender,
      });
    } else if (visible && mode === 'create') {
      form.resetFields();
    }
  }, [visible, mode, user, form]);

  const handleSubmit = async (values: CreateUserRequest) => {
    if (mode === 'create') {
      createUserMutation.mutate(values);
    } else if (mode === 'edit' && user) {
      updateUserMutation.mutate({
        id: user.id,
        data: values,
      });
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  const isLoading = createUserMutation.isLoading || updateUserMutation.isLoading;

  return (
    <Modal
      title={mode === 'create' ? 'Criar Novo Usuário' : 'Editar Usuário'}
      open={visible}
      onCancel={handleCancel}
      footer={null}
      width={800}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="mt-4"
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Nome"
              name="firstName"
              rules={[
                { required: true, message: 'Por favor, insira o nome!' },
                { min: 2, message: 'Nome deve ter pelo menos 2 caracteres!' },
              ]}
            >
              <Input placeholder="Digite o nome" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Sobrenome"
              name="lastName"
              rules={[
                { required: true, message: 'Por favor, insira o sobrenome!' },
                { min: 2, message: 'Sobrenome deve ter pelo menos 2 caracteres!' },
              ]}
            >
              <Input placeholder="Digite o sobrenome" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Por favor, insira o email!' },
                { type: 'email', message: 'Por favor, insira um email válido!' },
              ]}
            >
              <Input placeholder="Digite o email" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Telefone"
              name="phone"
              rules={[
                { required: true, message: 'Por favor, insira o telefone!' },
              ]}
            >
              <Input placeholder="Digite o telefone" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Nome de Usuário"
              name="username"
              rules={[
                { required: true, message: 'Por favor, insira o nome de usuário!' },
                { min: 3, message: 'Nome de usuário deve ter pelo menos 3 caracteres!' },
              ]}
            >
              <Input placeholder="Digite o nome de usuário" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Idade"
              name="age"
              rules={[
                { required: true, message: 'Por favor, insira a idade!' },
                { type: 'number', min: 1, max: 120, message: 'Idade deve estar entre 1 e 120 anos!' },
              ]}
            >
              <InputNumber
                placeholder="Digite a idade"
                className="w-full"
                min={1}
                max={120}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label="Gênero"
              name="gender"
              rules={[
                { required: true, message: 'Por favor, selecione o gênero!' },
              ]}
            >
              <Select placeholder="Selecione o gênero">
                <Option value="male">Masculino</Option>
                <Option value="female">Feminino</Option>
              </Select>
            </Form.Item>
          </Col>
          {mode === 'create' && (
            <Col xs={24} sm={12}>
              <Form.Item
                label="Senha"
                name="password"
                rules={[
                  { required: true, message: 'Por favor, insira a senha!' },
                  { min: 6, message: 'Senha deve ter pelo menos 6 caracteres!' },
                ]}
              >
                <Input.Password placeholder="Digite a senha" />
              </Form.Item>
            </Col>
          )}
        </Row>

        <Form.Item className="mb-0 pt-4">
          <div className="flex justify-end space-x-2">
            <Button onClick={handleCancel}>
              Cancelar
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={isLoading}
            >
              {mode === 'create' ? 'Criar Usuário' : 'Atualizar Usuário'}
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserFormModal;
