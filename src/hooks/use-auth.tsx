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
  updateUser: (userId: string, updates: Partial<Omit<User, 'id' | 'password'>>) => void;
  deleteUser: (userId: string) => void;
  changePassword: (userId: string, currentPassword?: string, newPassword?: string) => Promise<boolean>;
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
  
  const updateUser = (userId: string, updates: Partial<Omit<User, 'id' | 'password'>>) => {
    // Update the master list of users
    setUsers(prevUsers => 
      prevUsers.map(u => u.id === userId ? { ...u, ...updates } : u)
    );
    // If the updated user is the currently logged-in user, update the user state as well
    if (user && user.id === userId) {
      setUser(prevUser => prevUser ? { ...prevUser, ...updates } : null);
    }
  };

  const deleteUser = (userId: string) => {
    setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
  };

  const changePassword = useCallback(async (userId: string, currentPassword?: string, newPassword?: string): Promise<boolean> => {
    if (!currentPassword || !newPassword) return false;

    const userToUpdate = users.find(u => u.id === userId);
    if (userToUpdate && userToUpdate.password === currentPassword) {
        setUsers(prevUsers =>
            prevUsers.map(u => u.id === userId ? { ...u, password: newPassword } : u)
        );
        return true;
    }
    return false;
  }, [users]);


  const value = useMemo(() => ({ user, login, logout, users, addUser, updateUser, deleteUser, changePassword }), [user, login, users, changePassword]);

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
