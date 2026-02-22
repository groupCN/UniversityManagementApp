import { ThemedText } from "@/components/themed-text";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/ui/header";
import React, { useState } from "react";
import {
    FlatList,
    Linking,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNotifications } from "../../contexts/NotificationContext";

interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'document' | 'video' | 'link' | 'event';
  url?: string;
}

const GuestResourcesScreen = () => {
  const { addNotification } = useNotifications();
  const [resources, setResources] = useState<Resource[]>([
    {
      id: "res1",
      title: "University Calendar",
      description: "Academic calendar for the current semester",
      type: "document",
      url: "https://example.com/calendar.pdf"
    },
    {
      id: "res2",
      title: "Campus Tour Video",
      description: "Virtual tour of the university campus",
      type: "video",
      url: "https://example.com/tour"
    },
    {
      id: "res3",
      title: "Library Services",
      description: "Information about library resources and services",
      type: "link",
      url: "https://library.example.com"
    },
    {
      id: "res4",
      title: "Admission Requirements",
      description: "Requirements for admission to various programs",
      type: "document",
      url: "https://example.com/admissions.pdf"
    },
    {
      id: "res5",
      title: "Student Support Services",
      description: "Services available to support students",
      type: "link",
      url: "https://support.example.com"
    },
    {
      id: "res6",
      title: "Upcoming Events",
      description: "List of upcoming university events",
      type: "event",
      url: "https://events.example.com"
    },
  ]);

  const getResourceIcon = (type: string) => {
    switch(type) {
      case 'document':
        return '📄';
      case 'video':
        return '📹';
      case 'link':
        return '🔗';
      case 'event':
        return '📅';
      default:
        return '📁';
    }
  };

  const getResourceColor = (type: string) => {
    switch(type) {
      case 'document':
        return '#dbeafe'; // blue tint
      case 'video':
        return '#fed7e2'; // pink tint
      case 'link':
        return '#dcfce7'; // green tint
      case 'event':
        return '#fef3c7'; // yellow tint
      default:
        return '#f3f4f6'; // gray tint
    }
  };

  const handleResourcePress = (resource: Resource) => {
    // Add notification when accessing a resource
    addNotification(
      `Accessed resource: ${resource.title}`,
      'event'
    );
    
    // If resource has a URL, try to open it
    if (resource.url) {
      Linking.openURL(resource.url);
    }
  };

  const renderResource = ({ item }: { item: Resource }) => (
    <TouchableOpacity onPress={() => handleResourcePress(item)}>
      <Card style={[styles.resourceCard, { backgroundColor: getResourceColor(item.type) }]}>
        <View style={styles.resourceHeader}>
          <ThemedText style={styles.resourceIcon}>{getResourceIcon(item.type)}</ThemedText>
          <ThemedText style={styles.resourceTitle}>{item.title}</ThemedText>
        </View>
        <ThemedText style={styles.resourceDescription}>{item.description}</ThemedText>
        <ThemedText style={styles.resourceType}>{item.type.toUpperCase()}</ThemedText>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="University Resources" />
      
      <View style={styles.content}>
        <Card style={styles.introCard}>
          <ThemedText style={styles.introTitle}>Welcome to University Resources</ThemedText>
          <ThemedText style={styles.introText}>
            Explore various resources available at our university. As a guest, you can access 
            public information and resources. Create an account to access more features.
          </ThemedText>
        </Card>

        <ThemedText style={styles.sectionTitle}>Available Resources</ThemedText>
        
        <FlatList
          data={resources}
          renderItem={renderResource}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
        />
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
  introCard: {
    marginBottom: 16,
    padding: 16,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  introText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748b',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  resourceCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  resourceIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  resourceDescription: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  resourceType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    alignSelf: 'flex-end',
  },
});

export default GuestResourcesScreen;