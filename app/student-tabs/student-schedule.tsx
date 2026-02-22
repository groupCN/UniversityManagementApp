import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/ui/header';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';

// Define types for schedule data
type ScheduleTimeSlot = {
  room: string;
  type: string;
};

type DaySchedule = {
  [time: string]: ScheduleTimeSlot;
};

type GroupSchedule = {
  group_id: number;
  specialty: string;
  schedule: {
    [day: string]: DaySchedule;
  };
};

// Days of the week in the order they appear in the schedule
const DAYS_OF_WEEK = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

// Import schedules statically
const csGroup101 = require('../../schedules/CS/group_101.json');
const csGroup102 = require('../../schedules/CS/group_102.json');
const csGroup103 = require('../../schedules/CS/group_103.json');
const mathGroup201 = require('../../schedules/Math/group_201.json');
const mathGroup202 = require('../../schedules/Math/group_202.json');
const physicsGroup301 = require('../../schedules/Physics/group_301.json');
const physicsGroup302 = require('../../schedules/Physics/group_302.json');
const bioGroup401 = require('../../schedules/Biology/group_401.json');
const bioGroup402 = require('../../schedules/Biology/group_402.json');

// Map of group IDs to their schedule data
const SCHEDULE_MAP: Record<string, GroupSchedule> = {
  '101': csGroup101,
  '102': csGroup102,
  '103': csGroup103,
  '201': mathGroup201,
  '202': mathGroup202,
  '301': physicsGroup301,
  '302': physicsGroup302,
  '401': bioGroup401,
  '402': bioGroup402,
};

const StudentScheduleScreen = () => {
  const { user } = useAuth();
  const [scheduleData, setScheduleData] = useState<GroupSchedule | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState('Saturday');

  // Load schedule based on student's group
  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    if (!user) {
      Alert.alert('Error', 'User not authenticated');
      setLoading(false);
      return;
    }

    try {
      // Determine the group ID for the user
      // Default to '101' if no group is specified in user data
      const groupId = user.department || '101';
      
      // Look up the schedule in our map
      const schedule = SCHEDULE_MAP[groupId];
      
      if (schedule) {
        setScheduleData(schedule);
      } else {
        // If the user's group doesn't have a schedule, default to group 101
        setScheduleData(csGroup101);
      }
    } catch (error) {
      console.error('Error loading schedule:', error);
      Alert.alert('Error', 'Failed to load schedule data');
      // Set a default schedule in case of error
      setScheduleData(csGroup101);
    } finally {
      setLoading(false);
    }
  };

  const renderTimeSlot = ({ item }: { item: { time: string; slot: ScheduleTimeSlot } }) => (
    <Card style={styles.timeSlotCard}>
      <View style={styles.timeSlotHeader}>
        <ThemedText style={styles.timeText}>{item.time}</ThemedText>
        <View style={[styles.typeBadge, item.slot.type === 'lab' ? styles.labType : styles.classroomType]}>
          <ThemedText style={styles.typeText}>{item.slot.type.toUpperCase()}</ThemedText>
        </View>
      </View>
      <ThemedText style={styles.roomText}>Room: {item.slot.room}</ThemedText>
    </Card>
  );

  const getSortedTimeSlots = (daySchedule: DaySchedule) => {
    if (!daySchedule) return [];
    
    return Object.entries(daySchedule)
      .map(([time, slot]) => ({ time, slot }))
      .sort((a, b) => {
        // Convert time to comparable format for sorting (HH:MM -> minutes since midnight)
        const [aHour, aMin] = a.time.split(':').map(Number);
        const [bHour, bMin] = b.time.split(':').map(Number);
        return aHour * 60 + aMin - (bHour * 60 + bMin);
      });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.loadingContainer}>
          <ThemedText>Loading schedule...</ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  if (!scheduleData) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.container}>
          <ThemedText style={styles.noScheduleText}>No schedule available</ThemedText>
          <ThemedText style={styles.noScheduleSubtext}>
            Contact your administrator to assign you to a group
          </ThemedText>
        </ThemedView>
      </SafeAreaView>
    );
  }

  const daySchedule = scheduleData.schedule[selectedDay] || {};
  const sortedTimeSlots = getSortedTimeSlots(daySchedule);

  return (
    <SafeAreaView style={styles.container}>
      <Header title={`Schedule - Group ${scheduleData.group_id}`} />
      
      <View style={styles.headerContainer}>
        <ThemedText style={styles.groupInfo}>
          Specialty: {scheduleData.specialty} | Group: {scheduleData.group_id}
        </ThemedText>
      </View>

      <View style={styles.daySelectorContainer}>
        <FlatList
          horizontal
          data={DAYS_OF_WEEK}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.dayButton,
                selectedDay === item && styles.selectedDayButton
              ]}
              onPress={() => setSelectedDay(item)}
            >
              <ThemedText
                style={[
                  styles.dayButtonText,
                  selectedDay === item && styles.selectedDayButtonText
                ]}
              >
                {item.substring(0, 3)}
              </ThemedText>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daySelectorContent}
        />
      </View>

      <ScrollView style={styles.content}>
        {sortedTimeSlots.length > 0 ? (
          <FlatList
            data={sortedTimeSlots}
            renderItem={renderTimeSlot}
            keyExtractor={(item) => item.time}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scheduleList}
          />
        ) : (
          <View style={styles.emptyDayContainer}>
            <MaterialIcons name="event-available" size={60} color="#ccc" />
            <ThemedText style={styles.emptyDayText}>No classes scheduled for {selectedDay}</ThemedText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  groupInfo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#075ae0',
  },
  daySelectorContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  daySelectorContent: {
    paddingRight: 16,
  },
  dayButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedDayButton: {
    backgroundColor: '#075ae0',
    borderColor: '#075ae0',
  },
  dayButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  selectedDayButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  scheduleList: {
    paddingBottom: 20,
  },
  timeSlotCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  timeSlotHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  labType: {
    backgroundColor: '#fee2e2',
  },
  classroomType: {
    backgroundColor: '#dbeafe',
  },
  typeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  roomText: {
    fontSize: 16,
    color: '#666',
  },
  emptyDayContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyDayText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
    textAlign: 'center',
  },
  noScheduleText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 20,
  },
  noScheduleSubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
    color: '#666',
    paddingHorizontal: 20,
  },
});

export default StudentScheduleScreen;