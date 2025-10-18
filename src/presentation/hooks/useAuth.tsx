import { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../../core/entities';
import { SIMULATED_USER } from '../../data/repositories';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => void;
  signUp: (email: string, password: string, fullName: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(SIMULATED_USER);
  const [loading, setLoading] = useState(false);

  const signIn = (email: string, _password: string) => {
    setLoading(false);
    
    const user: User = {
      ...SIMULATED_USER,
      email,
    };
    setUser(user);
  };

  const signUp = (email: string, _password: string, fullName: string) => {
    setLoading(false);

    const user: User = {
      ...SIMULATED_USER,
      email,
      full_name: fullName,
    };
    setUser(user);
  };

  const signOut = () => {
    setLoading(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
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
