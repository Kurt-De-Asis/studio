'use client';

import type { User, Wallet, Transaction } from '@/lib/types';
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { mockUser, mockWallet, mockTransactions } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  wallet: Wallet | null;
  transactions: Transaction[];
  isLoading: boolean;
  login: (credentials: { email: string; name?: string; isNewUser?: boolean }) => void;
  logout: () => void;
  addFunds: (amount: number) => void;
  addTransaction: (newTxData: Omit<Transaction, 'id' | 'userId' | 'date'>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isServer = typeof window === 'undefined';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (isServer) {
        setIsLoading(false);
        return;
    };
    try {
      const storedUser = localStorage.getItem('user');
      const storedWallet = localStorage.getItem('wallet');
      const storedTransactions = localStorage.getItem('transactions');
      
      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedWallet) setWallet(JSON.parse(storedWallet));
      if (storedTransactions) setTransactions(JSON.parse(storedTransactions));

    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      logout();
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isServer || isLoading) return;
    try {
        if(user) localStorage.setItem('user', JSON.stringify(user));
        else localStorage.removeItem('user');

        if(wallet) localStorage.setItem('wallet', JSON.stringify(wallet));
        else localStorage.removeItem('wallet');

        if(transactions) localStorage.setItem('transactions', JSON.stringify(transactions));
        else localStorage.removeItem('transactions');
    } catch (error) {
        console.error("Failed to save data to localStorage", error);
    }
  }, [user, wallet, transactions, isLoading]);

  const logout = useCallback(() => {
    setUser(null);
    setWallet(null);
    setTransactions([]);
    if(!isServer){
        localStorage.removeItem('user');
        localStorage.removeItem('wallet');
        localStorage.removeItem('transactions');
    }
  }, []);

  const login = useCallback(({ email, name, isNewUser = false }: { email: string; name?: string; isNewUser?: boolean }) => {
    // Admin user logs in with mock data
    if (email === mockUser.email) {
      setUser(mockUser);
      setWallet(mockWallet);
      setTransactions(mockTransactions);
      toast({ title: "Login Successful!", description: "Welcome back, Admin!" });
      return;
    }
    
    // For other users, check if they exist or create new
    if(isServer) return;

    let existingUser = null;
    try {
        const storedUser = localStorage.getItem('user');
        if(storedUser) {
            const parsedUser = JSON.parse(storedUser);
            if(parsedUser.email === email) {
                existingUser = parsedUser;
            }
        }
    } catch (error) {
        console.error("Error reading from local storage during login", error);
    }


    if (existingUser && !isNewUser) {
        // Existing user logs in
        setUser(existingUser);
        const storedWallet = localStorage.getItem('wallet');
        const storedTransactions = localStorage.getItem('transactions');
        setWallet(storedWallet ? JSON.parse(storedWallet) : { balance: 0, loyaltyPoints: 0 });
        setTransactions(storedTransactions ? JSON.parse(storedTransactions) : []);
        toast({ title: "Login Successful!", description: "Welcome back!" });
    } else {
        // New user signs up
        const newUser: User = {
            id: `user-${Date.now()}`,
            name: name || email.split('@')[0],
            email: email,
            avatarUrl: '',
            role: 'customer',
            membership: 'Free',
        };
        setUser(newUser);
        setWallet({ balance: 0, loyaltyPoints: 0 });
        setTransactions([]);
        toast({ title: "Account Created!", description: "Welcome to zerefilogy." });
    }
  }, [toast]);

  const addFunds = useCallback((amount: number) => {
    if (amount <= 0) return;
    setWallet(prevWallet => {
      if (!prevWallet) return { balance: amount, loyaltyPoints: 0 };
      return {
        ...prevWallet,
        balance: prevWallet.balance + amount,
      };
    });
    toast({
        title: "Cash In Successful!",
        description: `₱${amount.toFixed(2)} has been added to your wallet.`,
    });
  }, [toast]);

  const addTransaction = useCallback((newTxData: Omit<Transaction, 'id' | 'userId' | 'date'>) => {
    if (!user || !wallet) return;

    const newTransaction: Transaction = {
      ...newTxData,
      id: `txn-${Date.now()}`,
      userId: user.id,
      date: new Date().toLocaleDateString(),
    };
    
    // Update wallet
    const newBalance = wallet.balance - newTxData.price;
    // Earn 1 point for every 10 pesos spent
    const newLoyaltyPoints = wallet.loyaltyPoints + Math.floor(newTxData.price / 10);
    
    setWallet({ balance: newBalance, loyaltyPoints: newLoyaltyPoints });
    setTransactions(prev => [newTransaction, ...prev]);

  }, [user, wallet]);


  return (
    <AuthContext.Provider value={{ user, wallet, transactions, isLoading, login, logout, addFunds, addTransaction }}>
      {children}
    </AuthContext.Provider>
  );
};
