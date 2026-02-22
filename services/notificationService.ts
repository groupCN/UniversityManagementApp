import { useEffect } from 'react';
import { useNotifications } from '../contexts/NotificationContext';

// Types for different notification categories
export type CourseNotificationType = 'material_updated' | 'assignment_due' | 'exam_date' | 'class_cancelled' | 'class_rescheduled';
export type SessionNotificationType = 'td_session' | 'tp_session' | 'exam_session' | 'session_cancelled' | 'session_rescheduled';
export type EventNotificationType = 'university_event' | 'workshop' | 'seminar' | 'deadline' | 'announcement';

export interface CourseNotification {
  type: CourseNotificationType;
  courseId: string;
  title: string;
  message: string;
  timestamp: Date;
}

export interface SessionNotification {
  type: SessionNotificationType;
  sessionId: string;
  title: string;
  message: string;
  timestamp: Date;
  date?: Date;
  room?: string;
}

export interface EventNotification {
  type: EventNotificationType;
  eventId: string;
  title: string;
  message: string;
  timestamp: Date;
  date?: Date;
}

// Service to handle sending notifications
export class NotificationService {
  private static instance: NotificationService;
  private addNotification: ((title: string, type: 'course' | 'session' | 'event' | 'general', userId?: string) => void) | null = null;

  public static getInstance(): NotificationService {
    if (!NotificationService.instance) {
      NotificationService.instance = new NotificationService();
    }
    return NotificationService.instance;
  }

  public initialize(addNotificationFunc: (title: string, type: 'course' | 'session' | 'event' | 'general', userId?: string) => void) {
    this.addNotification = addNotificationFunc;
  }

  // Send course-related notifications to students
  public sendCourseNotification(
    title: string,
    message: string,
    userId?: string,
    additionalData?: Partial<CourseNotification>
  ) {
    if (this.addNotification) {
      this.addNotification(title, 'course', userId);
    }
  }

  // Send session-related notifications to students
  public sendSessionNotification(
    title: string,
    message: string,
    userId?: string,
    additionalData?: Partial<SessionNotification>
  ) {
    if (this.addNotification) {
      this.addNotification(title, 'session', userId);
    }
  }

  // Send event notifications to guests and relevant users
  public sendEventNotification(
    title: string,
    message: string,
    userId?: string,
    additionalData?: Partial<EventNotification>
  ) {
    if (this.addNotification) {
      this.addNotification(title, 'event', userId);
    }
  }

  // Send general notifications to all users
  public sendGeneralNotification(
    title: string,
    message: string,
    userId?: string
  ) {
    if (this.addNotification) {
      this.addNotification(title, 'general', userId);
    }
  }
}

// Hook to initialize the notification service
export const useInitializeNotificationService = () => {
  const { addNotification } = useNotifications();
  
  // Initialize the notification service with the context's addNotification function
  useEffect(() => {
    const notificationService = NotificationService.getInstance();
    notificationService.initialize(addNotification);
  }, [addNotification]);
};