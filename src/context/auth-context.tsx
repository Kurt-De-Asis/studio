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

const getUserStorageKey = (key: string, email: string) => `zerefilogy_${key}_${email}`;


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
      const currentUserEmail = localStorage.getItem('zerefilogy_currentUserEmail');
      
      if (currentUserEmail) {
        if (currentUserEmail === mockUser.email) {
            setUser(mockUser);
            setWallet(mockWallet);
            setTransactions(mockTransactions);
        } else {
            const storedUser = localStorage.getItem(getUserStorageKey('user', currentUserEmail));
            const storedWallet = localStorage.getItem(getUserStorageKey('wallet', currentUserEmail));
            const storedTransactions = localStorage.getItem(getUserStorageKey('transactions', currentUserEmail));
            
            if (storedUser) setUser(JSON.parse(storedUser));
            if (storedWallet) setWallet(JSON.parse(storedWallet));
            if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
        }
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isServer || isLoading || !user || !user.email) return;
    
    if (user.email === mockUser.email) return;

    try {
        localStorage.setItem(getUserStorageKey('user', user.email), JSON.stringify(user));
        if (wallet) localStorage.setItem(getUserStorageKey('wallet', user.email), JSON.stringify(wallet));
        if (transactions) localStorage.setItem(getUserStorageKey('transactions', user.email), JSON.stringify(transactions));
    } catch (error) {
        console.error("Failed to save data to localStorage", error);
    }
  }, [user, wallet, transactions, isLoading]);

  const logout = useCallback(() => {
    setUser(null);
    setWallet(null);
    setTransactions([]);
    if(!isServer){
        localStorage.removeItem('zerefilogy_currentUserEmail');
    }
  }, []);

  const login = useCallback(({ email, name, isNewUser = false }: { email: string; name?: string; isNewUser?: boolean }) => {
    if (email === mockUser.email) {
      setUser(mockUser);
      setWallet(mockWallet);
      setTransactions(mockTransactions);
      if (!isServer) localStorage.setItem('zerefilogy_currentUserEmail', email);
      toast({ title: "Login Successful!", description: "Welcome back, Admin!" });
      return;
    }
    
    if(isServer) return;

    const storedUser = localStorage.getItem(getUserStorageKey('user', email));

    if (storedUser && !isNewUser) {
        const storedWallet = localStorage.getItem(getUserStorageKey('wallet', email));
        const storedTransactions = localStorage.getItem(getUserStorageKey('transactions', email));

        setUser(JSON.parse(storedUser));
        setWallet(storedWallet ? JSON.parse(storedWallet) : { balance: 0, loyaltyPoints: 0 });
        setTransactions(storedTransactions ? JSON.parse(storedTransactions) : []);
        localStorage.setItem('zerefilogy_currentUserEmail', email);
        toast({ title: "Login Successful!", description: "Welcome back!" });
    } else {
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
        localStorage.setItem('zerefilogy_currentUserEmail', email);
        if (isNewUser) {
          toast({ title: "Account Created!", description: "Welcome to zerefilogy." });
        } else {
          toast({ title: "Login Successful!", description: "Welcome!" });
        }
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
    
    const newBalance = wallet.balance - newTxData.price;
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
