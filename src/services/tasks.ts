import { Task } from '../types';

// Simulate task database
let tasks: Task[] = [
  {
    id: '1',
    title: 'Welcome to TaskFlow!',
    description: 'This is your first task. Try editing, completing, or deleting it.',
    completed: false,
    priority: 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: '1',
  },
  {
    id: '2',
    title: 'Explore the features',
    description: 'Try adding new tasks, toggling completion status, and organizing your workflow.',
    completed: true,
    priority: 'low',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    userId: '1',
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getAuthToken = (): string | null => {
  return localStorage.getItem('taskflow_token');
};

const validateAuth = (): string => {
  const token = getAuthToken();
  if (!token) {
    throw new Error('Authentication required');
  }
  return token;
};

export const tasksService = {
  async getTasks(): Promise<Task[]> {
    await delay(400);
    validateAuth();
    
    const user = JSON.parse(localStorage.getItem('taskflow_user') || '{}');
    return tasks.filter(task => task.userId === user.id);
  },

  async createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'userId'>): Promise<Task> {
    await delay(600);
    validateAuth();
    
    const user = JSON.parse(localStorage.getItem('taskflow_user') || '{}');
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      userId: user.id,
    };
    
    tasks.push(newTask);
    return newTask;
  },

  async updateTask(id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'userId'>>): Promise<Task> {
    await delay(400);
    validateAuth();
    
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }
    
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    return tasks[taskIndex];
  },

  async toggleTask(id: string): Promise<Task> {
    await delay(300);
    validateAuth();
    
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }
    
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      completed: !tasks[taskIndex].completed,
      updatedAt: new Date().toISOString(),
    };
    
    return tasks[taskIndex];
  },

  async deleteTask(id: string): Promise<void> {
    await delay(400);
    validateAuth();
    
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex === -1) {
      throw new Error('Task not found');
    }
    
    tasks.splice(taskIndex, 1);
  }
};