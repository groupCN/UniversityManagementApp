import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

type NotificationType = 'course' | 'session' | 'event' | 'general';

type Notification = {
  id: number;
  title: string;
  read: boolean;
  type: NotificationType;
  timestamp: Date;
  userId?: string; // For targeted notifications
};

type ContextType = {
  notifications: Notification[];
  unreadCount: number;
  unreadByType: Record<NotificationType, number>;
  addNotification: (title: string, type: NotificationType, userId?: string) => void;
  markAllAsRead: () => void;
  markAsRead: (id: number) => void;
  getNotificationsByType: (type: NotificationType) => Notification[];
};

const NotificationContext = createContext<ContextType | null>(null);

export const NotificationProvider = ({ children }: any) => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: "Welcome to the app 🎓", read: false, type: 'general', timestamp: new Date() },
  ]);

  // Filter notifications based on user role
  const filteredNotifications = notifications.filter(notification => {
    if (!user) return true; // Show general notifications to everyone
    
    // If notification has a specific user ID, only show to that user
    if (notification.userId && notification.userId !== user.id) {
      return false;
    }
    
    // Filter by user role
    if (user.role === 'student') {
      // Students see course and session notifications
      return notification.type === 'course' || 
             notification.type === 'session' || 
             notification.type === 'general';
    } else if (user.role === 'guest') {
      // Guests see event notifications
      return notification.type === 'event' || 
             notification.type === 'general';
    } else if (user.role === 'teacher') {
      // Teachers see course and session notifications
      return notification.type === 'course' || 
             notification.type === 'session' || 
             notification.type === 'general';
    }
    
    return true;
  });

  const unreadCount = filteredNotifications.filter((n) => !n.read).length;
  
  // Calculate unread count by type
  const unreadByType: Record<NotificationType, number> = {
    course: filteredNotifications.filter(n => n.type === 'course' && !n.read).length,
    session: filteredNotifications.filter(n => n.type === 'session' && !n.read).length,
    event: filteredNotifications.filter(n => n.type === 'event' && !n.read).length,
    general: filteredNotifications.filter(n => n.type === 'general' && !n.read).length,
  };

  const addNotification = (title: string, type: NotificationType, userId?: string) => {
    setNotifications((prev) => [
      { 
        id: Date.now(), 
        title, 
        read: false, 
        type,
        timestamp: new Date(),
        userId: userId || undefined
      },
      ...prev,
    ]);
  };

  const markAllAsRead = () => {
    setNotifications((prev) => 
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const getNotificationsByType = (type: NotificationType) => {
    return filteredNotifications.filter(notification => notification.type === type);
  };

  // Simulate receiving notifications based on user role and schedule
  useEffect(() => {
    if (user) {
      // Add sample notifications based on user role
      if (user.role === 'student') {
        // Add course and session notifications for students based on their group
        const studentGroup = user.group || '101';
        const studentDepartment = user.department || 'CS';
        
        // Sample course notifications
        setTimeout(() => {
          addNotification(`New materials available for ${studentDepartment} course`, 'course', user.id);
          addNotification(`Assignment deadline extended for ${studentDepartment} course`, 'course', user.id);
          
          // Session notifications based on their schedule
          addNotification(`TD session for ${studentDepartment} has been rescheduled to tomorrow 10:00 AM`, 'session', user.id);
          addNotification(`TP session in room ${studentDepartment}_lab_3 has been moved to ${studentDepartment}_lab_2`, 'session', user.id);
        }, 1500);
      } else if (user.role === 'guest') {
        // Add event notifications for guests
        setTimeout(() => {
          addNotification(`University Open Day is happening this Saturday`, 'event');
          addNotification(`New exhibition in the library starting next week`, 'event');
          addNotification(`Career fair event next month - register now!`, 'event');
        }, 1500);
      } else if (user.role === 'teacher') {
        // Add notifications for teachers
        setTimeout(() => {
          addNotification(`Attendance report for your classes is ready`, 'course', user.id);
          addNotification(`New assignment submissions for your course`, 'course', user.id);
        }, 1500);
      }
    }
  }, [user]);

  // Simulate periodic updates for schedule changes
  useEffect(() => {
    if (user && user.role === 'student') {
      // Simulate schedule changes that might happen periodically
      const interval = setInterval(() => {
        // Randomly generate schedule change notifications
        const changes = [
          `Class has been moved to a different room`,
          `Session time changed due to instructor availability`,
          `Lab session postponed to next day`,
          `Extra session added for exam preparation`
        ];
        
        const randomChange = changes[Math.floor(Math.random() * changes.length)];
        addNotification(`${randomChange}`, 'session', user.id);
      }, 30000); // Every 30 seconds for demo purposes

      return () => clearInterval(interval);
    }
  }, [user]);

  // Add some initial notifications when app starts
  useEffect(() => {
    // Add some system notifications
    const systemNotifications = [
      { title: "System maintenance scheduled for tonight", type: 'general' as NotificationType },
      { title: "New features added to the app", type: 'general' as NotificationType },
    ];
    
    systemNotifications.forEach(notification => {
      setTimeout(() => {
        addNotification(notification.title, notification.type);
      }, 2000);
    });
  }, []);

  return (
    <NotificationContext.Provider
      value={{ 
        notifications: filteredNotifications, 
        unreadCount, 
        unreadByType,
        addNotification, 
        markAllAsRead,
        markAsRead,
        getNotificationsByType
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationContext)!;