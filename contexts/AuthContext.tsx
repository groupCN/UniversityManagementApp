import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export type UserRole = "student" | "teacher" | "guest";

export interface User {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  role: UserRole;
  department?: string;
  group?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (userData: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    department?: string;
    group?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  savePersonalInfo: (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const checkStoredUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("@user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Error retrieving stored user:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkStoredUser();
  }, []);

  const login = async (userData: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: UserRole;
    department?: string;
    group?: string;
  }) => {
    setIsLoading(true);

    // In a real app, you would authenticate with backend
    // For now, we'll just create a user object
    const newUser: User = {
      id: userData.id,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password,
      role: userData.role,
      department: userData.department,
      group: userData.group,
    };

    // Retrieve personal info if available
    try {
      const personalInfo = await AsyncStorage.getItem(
        `@user_${userData.id}_info`,
      );
      if (personalInfo) {
        const info = JSON.parse(personalInfo);
        newUser.firstName = info.firstName;
        newUser.lastName = info.lastName;
      }
    } catch (error) {
      console.error("Error retrieving personal info:", error);
    }

    setUser(newUser);
    await AsyncStorage.setItem("@user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = async () => {
    setIsLoading(true);
    setUser(null);
    await AsyncStorage.removeItem("@user");
    await AsyncStorage.removeItem("@user_guest_user_info"); // Clear guest user data
    setIsLoading(false);
  };

  const savePersonalInfo = async (
    firstName: string,
    lastName: string,
    email: string,
    password: string,
  ) => {
    if (user) {
      const updatedUser = {
        ...user,
        firstName,
        lastName,
        email,
        password,
      };

      setUser(updatedUser);
      await AsyncStorage.setItem("@user", JSON.stringify(updatedUser));

      // Save personal info separately
      await AsyncStorage.setItem(
        `@user_${user.id}_info`,
        JSON.stringify({ firstName, lastName, email, password }),
      );
    }
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    savePersonalInfo,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
