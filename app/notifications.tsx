import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header";
import React, { useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "../contexts/AuthContext";
import { useNotifications } from "../contexts/NotificationContext";

export default function NotificationsScreen() {
  const { 
    notifications, 
    markAllAsRead, 
    markAsRead, 
    unreadByType,
    getNotificationsByType
  } = useNotifications();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState<'all' | 'course' | 'session' | 'event'>('all');

  // Get notifications based on the active filter
  const getFilteredNotifications = () => {
    if (activeFilter === 'all') return notifications;
    return getNotificationsByType(activeFilter as any);
  };

  const filteredNotifications = getFilteredNotifications();

  const getNotificationIcon = (type: string) => {
    switch(type) {
      case 'course':
        return '📚';
      case 'session':
        return '📅';
      case 'event':
        return '🎉';
      default:
        return '🔔';
    }
  };

  const getNotificationColor = (type: string) => {
    switch(type) {
      case 'course':
        return '#dbeafe'; // blue tint
      case 'session':
        return '#dcfce7'; // green tint
      case 'event':
        return '#fef3c7'; // yellow tint
      default:
        return '#f3f4f6'; // gray tint
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Notifications" />
      
      {/* Filter tabs based on user role */}
      <View style={styles.filterContainer}>
        <TouchableOpacity 
          key="filter-all"
          style={[styles.filterButton, activeFilter === 'all' && styles.activeFilter]}
          onPress={() => setActiveFilter('all')}
        >
          <ThemedText style={[styles.filterText, activeFilter === 'all' && styles.activeFilterText]}>All</ThemedText>
        </TouchableOpacity>
        
        {user?.role === 'student' && (
          <>
            <TouchableOpacity 
              key="filter-course"
              style={[styles.filterButton, activeFilter === 'course' && styles.activeFilter]}
              onPress={() => setActiveFilter('course')}
            >
              <ThemedText style={[styles.filterText, activeFilter === 'course' && styles.activeFilterText]}>Courses</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity 
              key="filter-session"
              style={[styles.filterButton, activeFilter === 'session' && styles.activeFilter]}
              onPress={() => setActiveFilter('session')}
            >
              <ThemedText style={[styles.filterText, activeFilter === 'session' && styles.activeFilterText]}>Sessions</ThemedText>
            </TouchableOpacity>
          </>
        )}
        
        {user?.role === 'guest' && (
          <TouchableOpacity 
            key="filter-event"
            style={[styles.filterButton, activeFilter === 'event' && styles.activeFilter]}
            onPress={() => setActiveFilter('event')}
          >
            <ThemedText style={[styles.filterText, activeFilter === 'event' && styles.activeFilterText]}>Events</ThemedText>
          </TouchableOpacity>
        )}
      </View>
      
      {/* Unread counts by type */}
      <View style={styles.statsContainer}>
        {user?.role === 'student' && (
          <>
            <View key="stat-course" style={styles.statBox}>
              <ThemedText style={styles.statNumber}>{unreadByType.course}</ThemedText>
              <ThemedText style={styles.statLabel}>Courses</ThemedText>
            </View>
            <View key="stat-session" style={styles.statBox}>
              <ThemedText style={styles.statNumber}>{unreadByType.session}</ThemedText>
              <ThemedText style={styles.statLabel}>Sessions</ThemedText>
            </View>
          </>
        )}
        {(user?.role === 'guest' || user?.role === 'student') && (
          <View key="stat-event" style={styles.statBox}>
            <ThemedText style={styles.statNumber}>{unreadByType.event}</ThemedText>
            <ThemedText style={styles.statLabel}>Events</ThemedText>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <FlatList
          data={filteredNotifications}
          keyExtractor={(item) => `notification-${item.id}`}
          renderItem={({ item }) => (
            <TouchableOpacity 
              key={`notification-item-${item.id}`}
              style={[styles.notificationItem, !item.read && styles.unread, { backgroundColor: getNotificationColor(item.type) }]}
              onPress={() => markAsRead(item.id)}
            >
              <View style={styles.notificationHeader}>
                <Text style={styles.notificationIcon}>{getNotificationIcon(item.type)}</Text>
                <ThemedText style={styles.notificationTitle}>{item.title}</ThemedText>
                {!item.read && <View style={styles.unreadIndicator} />}
              </View>
              <View style={styles.notificationMeta}>
                <ThemedText style={styles.notificationType}>
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                </ThemedText>
                <ThemedText style={styles.notificationTime}>
                  {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </ThemedText>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View key="empty-state" style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>📭</Text>
              <ThemedText style={styles.emptyStateText}>
                {activeFilter === 'all' 
                  ? 'No notifications yet' 
                  : `No ${activeFilter} notifications`}
              </ThemedText>
            </View>
          }
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          key="mark-all-read"
          title="Mark all as read"
          onPress={markAllAsRead}
          variant="outline"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: '#f8fafc'
  },
  content: {
    flex: 1,
    padding: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#e2e8f0',
  },
  activeFilter: {
    backgroundColor: '#075ae0',
  },
  filterText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterText: {
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statBox: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#075ae0',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
    textAlign: 'center',
  },
  notificationItem: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  unread: {
    borderLeftWidth: 4,
    borderLeftColor: '#075ae0',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  notificationIcon: {
    fontSize: 20,
    marginRight: 10,
    marginTop: 2,
  },
  notificationTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#075ae0',
    marginTop: 7,
  },
  notificationMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  notificationType: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  notificationTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyStateIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  buttonContainer: {
    padding: 16,
    margin: 16,
  },
});