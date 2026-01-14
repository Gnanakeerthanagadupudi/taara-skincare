'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// User interface matching the profile data structure
export interface User {
  id: string;
  email: string;
  phone?: string;
  userName: string;
  userImage: string;
  userImageAlt: string;
  skinType: string;
  lastAnalysis: string;
  healthScore: number;
  scoreTrend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  progressData: Array<{
    date: string;
    score: number;
    hydration: number;
    texture: number;
  }>;
  concerns: Array<{
    id: number;
    name: string;
    severity: 'low' | 'medium' | 'high';
    trend: 'improving' | 'stable' | 'worsening';
    description: string;
  }>;
  products: Array<{
    id: number;
    name: string;
    brand: string;
    category: string;
    image: string;
    imageAlt: string;
    matchScore: number;
    price: string;
    keyIngredients: string[];
  }>;
  morningRoutine: Array<{
    id: number;
    name: string;
    time: string;
    completed: boolean;
    category: 'morning' | 'evening';
  }>;
  eveningRoutine: Array<{
    id: number;
    name: string;
    time: string;
    completed: boolean;
    category: 'morning' | 'evening';
  }>;
  nutritionRecommendations: Array<{
    id: number;
    nutrient: string;
    benefit: string;
    sources: string[];
    icon: string;
  }>;
  nextCheckInDate: string;
  daysUntilCheckIn: number;
  quickStats: Array<{
    id: number;
    label: string;
    value: string;
    change: string;
    trend: 'up' | 'down' | 'stable';
    icon: string;
  }>;
  notificationSettings: Array<{
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    icon: string;
  }>;
}

// Internal user storage type (includes password)
interface StoredUser extends User {
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (identifier: string, password: string) => Promise<boolean>;
  signup: (email: string, phone: string | undefined, password: string, userName: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to get all users from localStorage
const getStoredUsers = (): StoredUser[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('taara_users');
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

// Helper function to save users to localStorage
const saveUsers = (users: StoredUser[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('taara_users', JSON.stringify(users));
};

// Helper function to create default user profile data
const createDefaultUserData = (userName: string, email: string, phone?: string): Omit<User, 'id' | 'email' | 'phone' | 'userName'> => {
  const today = new Date();
  const nextCheckIn = new Date(today);
  nextCheckIn.setDate(today.getDate() + 14); // 14 days from now

  return {
    userImage: '/assets/images/default-avatar.png',
    userImageAlt: `${userName}'s profile picture`,
    skinType: 'Not set',
    lastAnalysis: 'Not yet analyzed',
    healthScore: 0,
    scoreTrend: 'stable',
    lastUpdated: 'Just now',
    progressData: [],
    concerns: [],
    products: [],
    morningRoutine: [],
    eveningRoutine: [],
    nutritionRecommendations: [],
    nextCheckInDate: nextCheckIn.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    daysUntilCheckIn: 14,
    quickStats: [
      {
        id: 1,
        label: 'Routine Adherence',
        value: '0%',
        change: 'New',
        trend: 'stable',
        icon: 'CheckCircleIcon'
      },
      {
        id: 2,
        label: 'Hydration Level',
        value: '0%',
        change: 'New',
        trend: 'stable',
        icon: 'BeakerIcon'
      },
      {
        id: 3,
        label: 'Texture Score',
        value: '0%',
        change: 'New',
        trend: 'stable',
        icon: 'SparklesIcon'
      },
      {
        id: 4,
        label: 'Days Tracked',
        value: '0',
        change: 'New',
        trend: 'stable',
        icon: 'CalendarIcon'
      }
    ],
    notificationSettings: [
      {
        id: 'routine-reminders',
        label: 'Routine Reminders',
        description: 'Get notified when it\'s time for your morning and evening skincare routine',
        enabled: true,
        icon: 'BellIcon'
      },
      {
        id: 'check-in-alerts',
        label: 'Check-In Alerts',
        description: 'Receive reminders for your scheduled skin analysis check-ins',
        enabled: true,
        icon: 'CalendarDaysIcon'
      },
      {
        id: 'product-recommendations',
        label: 'Product Updates',
        description: 'Get notified about new product recommendations based on your progress',
        enabled: false,
        icon: 'SparklesIcon'
      },
      {
        id: 'nutrition-tips',
        label: 'Nutrition Tips',
        description: 'Receive personalized nutrition advice for better skin health',
        enabled: true,
        icon: 'LightBulbIcon'
      }
    ]
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('taara_current_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('taara_current_user');
      }
    }
    setIsLoading(false);
  }, []);

  // Validate email format
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate phone format
  const isValidPhone = (phone: string): boolean => {
    // Basic phone validation (allows digits, +, -, spaces, parentheses)
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  // Signup function
  const signup = async (
    email: string,
    phone: string | undefined,
    password: string,
    userName: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Validate inputs
    if (!email || !password || !userName) {
      return { success: false, error: 'Please fill in all required fields' };
    }

    if (!isValidEmail(email)) {
      return { success: false, error: 'Please enter a valid email address' };
    }

    if (phone && !isValidPhone(phone)) {
      return { success: false, error: 'Please enter a valid phone number' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long' };
    }

    // Check if user already exists
    const users = getStoredUsers();
    const emailExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
      return { success: false, error: 'An account with this email already exists' };
    }

    if (phone) {
      const phoneNormalized = phone.replace(/\s/g, '');
      const phoneExists = users.some((u) => u.phone && u.phone.replace(/\s/g, '') === phoneNormalized);
      if (phoneExists) {
        return { success: false, error: 'An account with this phone number already exists' };
      }
    }

    // Create new user
    const newUserId = Date.now().toString(); // Simple ID generation
    const defaultData = createDefaultUserData(userName, email, phone);

    const newUser: StoredUser = {
      id: newUserId,
      email: email.toLowerCase().trim(),
      phone: phone?.trim(),
      userName: userName.trim(),
      password, // In a real app, this would be hashed
      ...defaultData
    };

    // Save user to storage
    users.push(newUser);
    saveUsers(users);

    // Automatically log in the new user
    const { password: _, ...userWithoutPassword } = newUser;
    const userData = userWithoutPassword as User;
    setUser(userData);
    localStorage.setItem('taara_current_user', JSON.stringify(userData));

    return { success: true };
  };

  // Login function
  const login = async (identifier: string, password: string): Promise<boolean> => {
    const users = getStoredUsers();

    // Determine if identifier is email or phone
    const isEmail = isValidEmail(identifier);
    const isPhone = isValidPhone(identifier);

    if (!isEmail && !isPhone) {
      return false;
    }

    // Find user by email or phone
    const foundUser = users.find((u) => {
      if (isEmail) {
        return u.email.toLowerCase() === identifier.toLowerCase();
      } else {
        return u.phone && u.phone.replace(/\s/g, '') === identifier.replace(/\s/g, '');
      }
    });

    // Check password
    if (foundUser && foundUser.password === password) {
      // Remove password before storing user
      const { password: _, ...userWithoutPassword } = foundUser;
      const userData = userWithoutPassword as User;

      setUser(userData);
      localStorage.setItem('taara_current_user', JSON.stringify(userData));
      return true;
    }

    return false;
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('taara_current_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
