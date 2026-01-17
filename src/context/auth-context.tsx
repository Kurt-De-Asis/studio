
'use client';

import type { User, Wallet, Transaction } from '@/lib/types';
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { mockUser, mockWallet, mockTransactions } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

type MembershipTier = 'Free' | 'Basic' | 'Standard' | 'Premium';

interface AuthContextType {
  user: User | null;
  wallet: Wallet | null;
  transactions: Transaction[];
  isLoading: boolean;
  login: (credentials: { email: string; name?: string; isNewUser?: boolean }) => void;
  logout: () => void;
  addFunds: (amount: number) => void;
  addTransaction: (newTxData: Omit<Transaction, 'id' | 'userId' | 'date'>) => void;
  updateMembership: (newTierName: Exclude<MembershipTier, 'Free'>) => void;
  membershipTiers: Record<MembershipTier, { name: MembershipTier; price: number; discount: number; pointsMultiplier: number }>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isServer = typeof window === 'undefined';

const getUserStorageKey = (key: string, email: string) => `zerefilogy_${key}_${email}`;

const membershipTiersData: Record<MembershipTier, { name: MembershipTier; price: number; discount: number; pointsMultiplier: number }> = {
  Free: { name: 'Free', price: 0, discount: 0, pointsMultiplier: 1 },
  Basic: { name: 'Basic', price: 199, discount: 0.05, pointsMultiplier: 1.2 },
  Standard: { name: 'Standard', price: 299, discount: 0.10, pointsMultiplier: 1.5 },
  Premium: { name: 'Premium', price: 399, discount: 0.15, pointsMultiplier: 2 },
};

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
        // The mock user should always load with its specific data for demo purposes
        if (currentUserEmail === mockUser.email) {
            setUser(mockUser);
            setWallet(mockWallet);
            setTransactions(mockTransactions);
        } else {
            const storedUser = localStorage.getItem(getUserStorageKey('user', currentUserEmail));
            const storedWallet = localStorage.getItem(getUserStorageKey('wallet', currentUserEmail));
            const storedTransactions = localStorage.getItem(getUserStorageKey('transactions', currentUserEmail));
            
            if (storedUser) setUser(JSON.parse(storedUser));
            else setUser(null);

            if (storedWallet) setWallet(JSON.parse(storedWallet));
            else setWallet({ balance: 0, loyaltyPoints: 0 });

            if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
            else setTransactions([]);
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
    
    // Don't save mock data to a user's storage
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
    if (email === mockUser.email && !isNewUser) {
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
        localStorage.setItem(getUserStorageKey('user', newUser.email), JSON.stringify(newUser));
        localStorage.setItem(getUserStorageKey('wallet', newUser.email), JSON.stringify({ balance: 0, loyaltyPoints: 0 }));
        localStorage.setItem(getUserStorageKey('transactions', newUser.email), JSON.stringify([]));
        localStorage.setItem('zerefilogy_currentUserEmail', email);
        if (isNewUser) {
          // No toast here, handled by signup page
        } else {
          toast({ title: "Login Successful!", description: "Welcome!" });
        }
    }
  }, [toast]);
  
  const updateMembership = useCallback((newTierName: Exclude<MembershipTier, 'Free'>) => {
    if (!user || !wallet) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'You must be logged in to upgrade your membership.',
        });
        return;
    }

    const newTier = membershipTiersData[newTierName];
    if (wallet.balance < newTier.price) {
        toast({
            variant: 'destructive',
            title: 'Insufficient Funds',
            description: `You need ₱${newTier.price.toFixed(2)} to upgrade. Please add funds to your wallet.`,
        });
        return;
    }

    setWallet(prevWallet => ({
        ...prevWallet!,
        balance: prevWallet!.balance - newTier.price,
    }));

    setUser(prevUser => ({
        ...prevUser!,
        membership: newTierName,
    }));
    
    toast({
        title: 'Upgrade Successful!',
        description: `You are now a ${newTierName} member.`,
    });

}, [user, wallet, toast]);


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

    const currentTier = membershipTiersData[user.membership];
    const pointsMultiplier = currentTier.pointsMultiplier;

    const newTransaction: Transaction = {
      ...newTxData,
      id: `txn-${Date.now()}`,
      userId: user.id,
      date: new Date().toLocaleDateString(),
    };
    
    const newBalance = wallet.balance - newTransaction.price;
    const newLoyaltyPoints = wallet.loyaltyPoints + Math.floor(newTxData.price / 10 * pointsMultiplier);
    
    setWallet({ balance: newBalance, loyaltyPoints: newLoyaltyPoints });
    setTransactions(prev => [newTransaction, ...prev]);

  }, [user, wallet]);


  return (
    <AuthContext.Provider value={{ user, wallet, transactions, isLoading, login, logout, addFunds, addTransaction, updateMembership, membershipTiers: membershipTiersData }}>
      {children}
    </AuthContext.Provider>
  );
};

    