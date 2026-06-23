import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface PushNotificationProps {
  onPress: () => void;
}

export function PushNotification({ onPress }: PushNotificationProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.95}
    >
      <View style={styles.content}>
        {/* App Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.icon}>
            <Icon name="package" size={24} color="#FFFFFF" />
          </View>
        </View>

        {/* Notification Content */}
        <View style={styles.textContainer}>
          <View style={styles.header}>
            <Text style={styles.appName}>MUSHROOM MONITOR</Text>
            <Text style={styles.time}>now</Text>
          </View>

          <Text style={styles.title}>High Humidity Alert ⚠️</Text>

          <Text style={styles.message}>
            High humidity (92%) detected in Bag ID: BAG-1024 at Rack A - Row 3 -
            Shelf 2. Immediate action recommended.
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 28,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
  },
  content: {
    flexDirection: 'row',
    gap: 16,
  },
  iconContainer: {
    paddingTop: 2,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#73AD77',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#73AD77',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  textContainer: {
    flex: 1,
    paddingTop: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  appName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#272A2E',
    letterSpacing: 0.3,
  },
  time: {
    fontSize: 12,
    color: '#6B726C',
    fontWeight: '500',
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#272A2E',
    marginBottom: 6,
    lineHeight: 20,
  },
  message: {
    fontSize: 13,
    color: 'rgba(39, 42, 46, 0.8)',
    lineHeight: 18,
  },
});
