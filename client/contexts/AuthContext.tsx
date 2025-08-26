import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { App } from 'antd';
import { User, AuthState, LoginRequest, LoginResponse } from '@shared/auth';
import { authService } from '../services/authService';

interface AuthContextType extends AuthState {
  login: (credentials: LoginRequest) => Promise<boolean>;
  logout: () => void;
  refreshSession: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthAction = 
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'REFRESH_SUCCESS'; payload: { token: string } }
  | { type: 'SET_LOADING'; payload: boolean };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        isLoading: false,
      };
    case 'REFRESH_SUCCESS':
      return {
        ...state,
        token: action.payload.token,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const { notification } = App.useApp();

  useEffect(() => {
    if (state.isAuthenticated && state.token) {
      const interval = setInterval(() => {
        refreshSession();
      }, 10* 60 * 1000);

      return () => clearInterval(interval);
    }
  }, [state.isAuthenticated, state.token]);


  useEffect(() => {
    const loadSavedSession = async () => {
      const savedToken = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (savedToken && savedUser) {
        try {
          const user: User = JSON.parse(savedUser);
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: savedToken } });
          
          await authService.getCurrentUser(savedToken);
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          localStorage.removeItem('refreshToken');
          dispatch({ type: 'LOGOUT' });
        }
      }
    };

    loadSavedSession();
  }, []);

  const login = useCallback(async (credentials: LoginRequest): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const response: LoginResponse = await authService.login(credentials);

      const role: 'admin' | 'user' = response.username === 'emilys' ? 'admin' : 'user';
      
      if (!['admin', 'user'].includes(role)) {
        notification.error({
          message: 'Acesso Negado',
          description: 'Usuário não cadastrado no sistema',
        });
        dispatch({ type: 'LOGIN_FAILURE' });
        return false;
      }

      const user: User = {
        id: response.id,
        username: response.username,
        email: response.email,
        firstName: response.firstName,
        lastName: response.lastName,
        gender: response.gender,
        image: response.image,
        role,
      };

      localStorage.setItem('token', response.token);
      localStorage.setItem('refreshToken', response.refreshToken);
      localStorage.setItem('user', JSON.stringify(user));

      dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: response.token } });
      
      notification.success({
        message: 'Login realizado com sucesso',
        description: `Bem-vindo, ${user.firstName}!`,
      });
      
      return true;
    } catch (error: any) {
      dispatch({ type: 'LOGIN_FAILURE' });
      
      notification.error({
        message: 'Erro no login',
        description: error.response?.data?.message || 'Credenciais inválidas',
      });
      
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    dispatch({ type: 'LOGOUT' });
    
    notification.info({
      message: 'Logout realizado',
      description: 'Você foi desconectado do sistema',
    });
  }, []);

  const refreshSession = useCallback(async (): Promise<boolean> => {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (!refreshToken) {
      logout();
      return false;
    }

    try {
      const response = await authService.refreshToken(refreshToken);
      
      localStorage.setItem('token', response.token);
      localStorage.setItem('refreshToken', response.refreshToken);
      
      dispatch({ type: 'REFRESH_SUCCESS', payload: { token: response.token } });
      
      return true;
    } catch (error) {
      logout();
      return false;
    }
  }, [logout]);

  const value: AuthContextType = {
    ...state,
    login,
    logout,
    refreshSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
