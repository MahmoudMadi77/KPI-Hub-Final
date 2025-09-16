"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { User, Role } from '@/lib/types';
import { users as initialUsers } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  users: User[];
  addUser: (user: Omit<User, 'id'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(initialUsers);

  const login = useCallback(async (email: string, password?: string): Promise<boolean> => {
    // In a real app, never handle passwords client-side. This is for mock purposes only.
    const userToLogin = users.find(u => u.email === email && u.password === password);
    if (userToLogin) {
      // Don't store password in the user state
      const { password: _, ...userWithoutPassword } = userToLogin;
      setUser(userWithoutPassword);
      return true;
    }
    return false;
  }, [users]);

  const logout = () => {
    setUser(null);
  };

  const addUser = (newUser: Omit<User, 'id'>) => {
    const userWithId = { ...newUser, id: `user-${Date.now()}` };
    setUsers(prevUsers => [...prevUsers, userWithId]);
  };

  const value = useMemo(() => ({ user, login, logout, users, addUser }), [user, login, users, addUser]);

  return (
    <AuthContext.Provider value={value}>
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
