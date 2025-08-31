import { AuthResponse, LoginCredentials, SignupCredentials, User } from '../types';

// Simulate JWT token generation
const generateToken = (userId: string): string => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ 
    userId, 
    exp: Math.floor(Date.now() / 1000) + 86400 // 24 hours
  }));
  const signature = btoa(`${header}.${payload}.signature`);
  return `${header}.${payload}.${signature}`;
};

// Simulate user database
const users: User[] = [
  {
    id: '1',
    name: 'Demo User',
    email: 'demo@example.com',
    createdAt: new Date().toISOString(),
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  async signup(credentials: SignupCredentials): Promise<AuthResponse> {
    await delay(800);
    
    // Check if user already exists
    const existingUser = users.find(u => u.email === credentials.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Create new user
    const newUser: User = {
      id: Date.now().toString(),
      name: credentials.name,
      email: credentials.email,
      createdAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    
    const token = generateToken(newUser.id);
    
    return {
      token,
      user: newUser,
    };
  },

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    await delay(800);
    
    // For demo purposes, accept demo@example.com with any password
    // or create a new user for any other email
    let user = users.find(u => u.email === credentials.email);
    
    if (!user) {
      // Create user if doesn't exist (for demo)
      user = {
        id: Date.now().toString(),
        name: credentials.email.split('@')[0],
        email: credentials.email,
        createdAt: new Date().toISOString(),
      };
      users.push(user);
    }
    
    const token = generateToken(user.id);
    
    return {
      token,
      user,
    };
  },

  async validateToken(token: string): Promise<User | null> {
    try {
      const [, payload] = token.split('.');
      const decoded = JSON.parse(atob(payload));
      
      // Check expiration
      if (decoded.exp < Math.floor(Date.now() / 1000)) {
        return null;
      }
      
      const user = users.find(u => u.id === decoded.userId);
      return user || null;
    } catch {
      return null;
    }
  },

  logout(): void {
    localStorage.removeItem('taskflow_token');
    localStorage.removeItem('taskflow_user');
  }
};