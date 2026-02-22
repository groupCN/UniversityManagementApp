import { ThemedText } from "@/components/themed-text";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/ui/header";
import React, { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";
import { useNotifications } from "../../contexts/NotificationContext";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  group: string;
  attendanceRate: number;
  lastAttendance: string;
}

const TeacherStudentsScreen = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data for students
  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      const mockStudents: Student[] = [
        {
          id: "stud1",
          firstName: "John",
          lastName: "Doe",
          email: "john.doe@university.edu",
          department: "CS",
          group: "101",
          attendanceRate: 95,
          lastAttendance: "2026-02-10"
        },
        {
          id: "stud2",
          firstName: "Jane",
          lastName: "Smith",
          email: "jane.smith@university.edu",
          department: "CS",
          group: "101",
          attendanceRate: 87,
          lastAttendance: "2026-02-12"
        },
        {
          id: "stud3",
          firstName: "Mike",
          lastName: "Johnson",
          email: "mike.johnson@university.edu",
          department: "CS",
          group: "102",
          attendanceRate: 92,
          lastAttendance: "2026-02-11"
        },
        {
          id: "stud4",
          firstName: "Sarah",
          lastName: "Wilson",
          email: "sarah.wilson@university.edu",
          department: "Math",
          group: "201",
          attendanceRate: 78,
          lastAttendance: "2026-02-09"
        },
        {
          id: "stud5",
          firstName: "David",
          lastName: "Brown",
          email: "david.brown@university.edu",
          department: "Physics",
          group: "301",
          attendanceRate: 89,
          lastAttendance: "2026-02-12"
        },
      ];
      
      setStudents(mockStudents);
      setLoading(false);
    }, 1000);
  }, []);

  const renderStudent = ({ item }: { item: Student }) => (
    <TouchableOpacity onPress={() => {
      // Add notification when viewing student details
      addNotification(
        `Viewing details for ${item.firstName} ${item.lastName}`,
        'general',
        user?.id
      );
    }}>
      <Card style={styles.studentCard}>
        <View style={styles.studentInfo}>
          <ThemedText style={styles.studentName}>
            {item.firstName} {item.lastName}
          </ThemedText>
          <ThemedText style={styles.studentEmail}>{item.email}</ThemedText>
        </View>
        
        <View style={styles.studentDetails}>
          <View style={styles.detailItem}>
            <ThemedText style={styles.detailLabel}>Group</ThemedText>
            <ThemedText style={styles.detailValue}>{item.department} - {item.group}</ThemedText>
          </View>
          
          <View style={styles.detailItem}>
            <ThemedText style={styles.detailLabel}>Attendance</ThemedText>
            <ThemedText style={[
              styles.detailValue, 
              { color: item.attendanceRate >= 90 ? '#10b981' : item.attendanceRate >= 80 ? '#f59e0b' : '#ef4444' }
            ]}>
              {item.attendanceRate}%
            </ThemedText>
          </View>
          
          <View style={styles.detailItem}>
            <ThemedText style={styles.detailLabel}>Last Seen</ThemedText>
            <ThemedText style={styles.detailValue}>{item.lastAttendance}</ThemedText>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Students" />
      
      <View style={styles.content}>
        <Card style={styles.statsCard}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>{students.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Total Students</ThemedText>
          </View>
          
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>
              {students.length > 0 
                ? Math.round(students.reduce((sum, student) => sum + student.attendanceRate, 0) / students.length) 
                : 0}%
            </ThemedText>
            <ThemedText style={styles.statLabel}>Avg. Attendance</ThemedText>
          </View>
          
          <View style={styles.statBox}>
            <ThemedText style={styles.statNumber}>
              {students.filter(s => s.attendanceRate < 80).length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Low Attendance</ThemedText>
          </View>
        </Card>

        {loading ? (
          <View style={styles.loadingContainer}>
            <ThemedText>Loading students...</ThemedText>
          </View>
        ) : (
          <FlatList
            data={students}
            renderItem={renderStudent}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    marginBottom: 16,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#075ae0',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  studentCard: {
    padding: 16,
    marginBottom: 12,
  },
  studentInfo: {
    marginBottom: 12,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600',
  },
  studentEmail: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  studentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TeacherStudentsScreen;