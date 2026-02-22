import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Header } from "@/components/ui/header";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNotifications } from "../../contexts/NotificationContext";

const GuestHomeScreen = () => {
  const { addNotification } = useNotifications();
  const [features, setFeatures] = useState([
    {
      id: "1",
      title: "Course Information",
      description: "Browse available courses and programs",
      icon: "📚"
    },
    {
      id: "2",
      title: "Campus Map",
      description: "Navigate around the university campus",
      icon: "🗺️"
    },
    {
      id: "3",
      title: "Events Calendar",
      description: "Check upcoming events and activities",
      icon: "📅"
    },
    {
      id: "4",
      title: "Admissions Info",
      description: "Learn about admission procedures",
      icon: "🎓"
    },
  ]);

  const handleFeaturePress = (feature: any) => {
    if (feature.title === "Campus Map") {
      handleViewMap();
    }
    // Add notification when accessing a feature
    addNotification(
      `Accessed feature: ${feature.title}`,
      'event'
    );
  };

  const handleContactPress = () => {
    // Add notification when contacting
    addNotification(
      "Contact information accessed",
      'event'
    );
  };

  const handleViewMap = () => {
    Alert.alert('Campus Map', 'Interactive campus map would be displayed here');
  };

  const handleFindBuilding = () => {
    Alert.alert('Building Finder', 'Building search functionality would be implemented here');
  };

  const handleViewEvents = () => {
    Alert.alert('Campus Events', 'Upcoming events and activities would be listed here');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Welcome" />
      
      <ScrollView style={styles.content}>
        <Card style={styles.heroCard}>
          <ThemedText style={styles.heroTitle}>University Management System</ThemedText>
          <ThemedText style={styles.heroSubtitle}>
            Explore our university's digital platform
          </ThemedText>
          
          <Image
            style={styles.heroImage}
            resizeMode="contain"
          />
          
          <ThemedText style={styles.heroDescription}>
            Welcome to our university's digital platform. As a guest, you can explore 
            available resources and information. Sign up to access personalized features.
          </ThemedText>
        </Card>

        <Card style={styles.featuresCard}>
          <ThemedText style={styles.featuresTitle}>Explore Features</ThemedText>
          
          <View style={styles.featuresGrid}>
            {features.map((feature) => (
              <TouchableOpacity 
                key={feature.id} 
                style={styles.featureItem}
                onPress={() => handleFeaturePress(feature)}
              >
                <ThemedText style={styles.featureIcon}>{feature.icon}</ThemedText>
                <ThemedText style={styles.featureTitle}>{feature.title}</ThemedText>
                <ThemedText style={styles.featureDescription}>{feature.description}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Campus Map Section */}
        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Campus Navigation</ThemedText>
          </View>
          <ThemedText style={styles.sectionDescription}>
            Explore the university campus with our interactive map. Find buildings, 
            classrooms, facilities, and services easily.
          </ThemedText>
          
          <Button
            title="View Campus Map"
            onPress={handleViewMap}
            style={styles.primaryButton}
          />
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Quick Search</ThemedText>
          </View>
          
          <View style={styles.searchOptions}>
            <Button
              title="Find Building"
              variant="secondary"
              onPress={handleFindBuilding}
              style={styles.searchButton}
            />
            <Button
              title="Campus Events"
              variant="secondary"
              onPress={handleViewEvents}
              style={styles.searchButton}
            />
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Popular Locations</ThemedText>
          </View>
          
          <View style={styles.locationsList}>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Main Library</ThemedText>
              <ThemedText style={styles.locationInfo}>Building A, Floor 2</ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Student Center</ThemedText>
              <ThemedText style={styles.locationInfo}>Building B, Ground Floor</ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Science Building</ThemedText>
              <ThemedText style={styles.locationInfo}>Building C, All Floors</ThemedText>
            </View>
            <View style={styles.locationItem}>
              <ThemedText style={styles.locationName}>Dining Hall</ThemedText>
              <ThemedText style={styles.locationInfo}>Building D, Ground Floor</ThemedText>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Emergency Services</ThemedText>
          </View>
          <View style={styles.emergencyInfo}>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>Campus Security:</ThemedText>
              <ThemedText style={styles.emergencyNumber}>(555) 123-4567</ThemedText>
            </View>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>Health Center:</ThemedText>
              <ThemedText style={styles.emergencyNumber}>(555) 123-4568</ThemedText>
            </View>
            <View style={styles.emergencyItem}>
              <ThemedText style={styles.emergencyLabel}>Emergency:</ThemedText>
              <ThemedText style={styles.emergencyNumber}>911</ThemedText>
            </View>
          </View>
        </Card>

        <Card style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Transportation</ThemedText>
          </View>
          <View style={styles.transportInfo}>
            <ThemedText style={styles.transportItem}>• Campus Shuttle: Every 15 minutes</ThemedText>
            <ThemedText style={styles.transportItem}>• Bike Rentals: Available at Student Center</ThemedText>
            <ThemedText style={styles.transportItem}>• Parking: Multiple lots available</ThemedText>
            <ThemedText style={styles.transportItem}>• Public Transit: Bus stop at main entrance</ThemedText>
          </View>
        </Card>

        <Card style={styles.contactCard}>
          <ThemedText style={styles.contactTitle}>Need More Information?</ThemedText>
          <ThemedText style={styles.contactDescription}>
            Contact our admissions office for detailed information about programs, 
            admission procedures, and campus facilities.
          </ThemedText>
          
          <TouchableOpacity 
            style={styles.contactButton}
            onPress={() => {
              Linking.openURL('mailto:admissions@university.edu');
              handleContactPress();
            }}
          >
            <ThemedText style={styles.contactButtonText}>Contact Admissions</ThemedText>
          </TouchableOpacity>
        </Card>

        <Card style={styles.ctaCard}>
          <ThemedText style={styles.ctaTitle}>Ready to Join Us?</ThemedText>
          <ThemedText style={styles.ctaDescription}>
            Create an account to access personalized features and resources tailored to your needs.
          </ThemedText>
          
          <Button
            title="Sign Up Now"
            onPress={() => {
              addNotification("User clicked sign up from guest home", 'event');
            }}
          />
        </Card>
      </ScrollView>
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
  heroCard: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroImage: {
    width: 150,
    height: 150,
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: '#64748b',
  },
  featuresCard: {
    padding: 16,
    marginBottom: 16,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureItem: {
    width: '48%',
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
    textAlign: 'center',
    color: '#64748b',
  },
  contactCard: {
    padding: 16,
    marginBottom: 16,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  contactDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748b',
    marginBottom: 16,
  },
  contactButton: {
    backgroundColor: '#075ae0',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  ctaCard: {
    padding: 16,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  ctaDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748b',
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionDescription: {
    lineHeight: 22,
    marginBottom: 16,
  },
  primaryButton: {
    marginTop: 8,
  },
  searchOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  searchButton: {
    flex: 1,
  },
  locationsList: {
    marginTop: 8,
  },
  locationItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  locationName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  locationInfo: {
    fontSize: 14,
    opacity: 0.7,
  },
  emergencyInfo: {
    marginTop: 8,
  },
  emergencyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  emergencyLabel: {
    fontWeight: '600',
  },
  emergencyNumber: {
    fontWeight: '700',
    color: '#ef4444',
  },
  transportInfo: {
    marginTop: 8,
  },
  transportItem: {
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default GuestHomeScreen;