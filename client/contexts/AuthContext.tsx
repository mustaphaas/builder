import React, { createContext, useContext, useState } from "react";

// Simple user interface without Firebase dependency
interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: "admin" | "company" | "superuser";
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signUp: (
    email: string,
    password: string,
    profile: Partial<UserProfile>,
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock authentication - no Firebase
  const signIn = async (email: string, password: string): Promise<void> => {
    setLoading(true);
    try {
      // Mock successful sign in
      const mockUser: User = {
        uid: "mock-user-id",
        email: email,
        displayName: "Mock User",
      };
      const mockProfile: UserProfile = {
        uid: "mock-user-id",
        email: email,
        displayName: "Mock User",
        role: "company",
        createdAt: new Date(),
      };

      setUser(mockUser);
      setUserProfile(mockProfile);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    profileData: Partial<UserProfile>,
  ): Promise<void> => {
    setLoading(true);
    try {
      // Mock successful sign up
      const mockUser: User = {
        uid: "mock-user-id",
        email: email,
        displayName: profileData.displayName || "Mock User",
      };
      const mockProfile: UserProfile = {
        uid: "mock-user-id",
        email: email,
        displayName: profileData.displayName || "Mock User",
        role: profileData.role || "company",
        createdAt: new Date(),
      };

      setUser(mockUser);
      setUserProfile(mockProfile);
    } finally {
      setLoading(false);
    }
  };

  const signOut = async (): Promise<void> => {
    setLoading(true);
    try {
      setUser(null);
      setUserProfile(null);
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// HOC for protecting routes
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: "company" | "admin" | "superuser";
  fallback?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  fallback = <div>Access Denied</div>,
}) => {
  const { user, userProfile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!user || !userProfile) {
    // Redirect to login
    window.location.href = "/login";
    return null;
  }

  if (
    requiredRole &&
    userProfile.role !== requiredRole &&
    userProfile.role !== "superuser"
  ) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

// Hook for checking roles
export const useRole = () => {
  const { userProfile } = useAuth();

  return {
    isCompany: userProfile?.role === "company",
    isAdmin: userProfile?.role === "admin" || userProfile?.role === "superuser",
    isSuperUser: userProfile?.role === "superuser",
    role: userProfile?.role,
  };
};

// Hook for checking if user is authenticated
export const useAuthState = () => {
  const { user, userProfile, loading } = useAuth();

  return {
    isAuthenticated: !!user && !!userProfile,
    isLoading: loading,
    user,
    userProfile,
  };
};
