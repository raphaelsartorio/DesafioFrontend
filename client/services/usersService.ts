import apiClient from './api';

export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  ip: string;
  address: {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    country: string;
  };
  macAddress: string;
  university: string;
  bank: {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
  };
  company: {
    department: string;
    name: string;
    title: string;
    address: {
      address: string;
      city: string;
      state: string;
      stateCode: string;
      postalCode: string;
      coordinates: {
        lat: number;
        lng: number;
      };
      country: string;
    };
  };
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: {
    coin: string;
    wallet: string;
    network: string;
  };
  role: string;
}

export interface UsersResponse {
  users: DummyUser[];
  total: number;
  skip: number;
  limit: number;
}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  phone: string;
  username: string;
  password: string;
  gender: string;
}

export interface UpdateUserRequest extends Partial<CreateUserRequest> {
  id: number;
}

export class UsersService {
  async getUsers(params: {
    skip?: number;
    limit?: number;
    search?: string;
  } = {}): Promise<UsersResponse> {
    const { skip = 0, limit = 10, search } = params;
    
    let url = `/users?limit=${limit}&skip=${skip}`;
    
    if (search && search.trim()) {
      url = `/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`;
    }
    
    const response = await apiClient.get<UsersResponse>(url);
    return response.data;
  }

  async getUserById(id: number): Promise<DummyUser> {
    const response = await apiClient.get<DummyUser>(`/users/${id}`);
    return response.data;
  }

  async createUser(userData: CreateUserRequest): Promise<DummyUser> {
    const response = await apiClient.post<DummyUser>('/users/add', userData);
    return response.data;
  }

  async updateUser(id: number, userData: Partial<UpdateUserRequest>): Promise<DummyUser> {
    const response = await apiClient.put<DummyUser>(`/users/${id}`, userData);
    return response.data;
  }

  async deleteUser(id: number): Promise<{ id: number; isDeleted: boolean }> {
    const response = await apiClient.delete<{ id: number; isDeleted: boolean }>(`/users/${id}`);
    return response.data;
  }
}

export const usersService = new UsersService();
