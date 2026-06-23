import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface BottomNavProps {
  active: 'monitor' | 'alerts' | 'history';
  navigation: any;
}

export function BottomNav({ active, navigation }: BottomNavProps) {
  const navItems = [
    { id: 'monitor', label: 'Monitor', icon: 'activity', screen: 'Monitor' },
    { id: 'alerts', label: 'Alerts', icon: 'bell', screen: 'Alerts' },
    { id: 'history', label: 'History', icon: 'clock', screen: 'History' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.navContainer}>
        {navItems.map((item) => {
          const isActive = active === item.id;

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.navItem}
              onPress={() => navigation.navigate(item.screen)}
              activeOpacity={0.7}
            >
              <Icon
                name={item.icon}
                size={24}
                color={isActive ? '#3B4D43' : '#6B726C'}
              />
              <Text
                style={[
                  styles.navLabel,
                  isActive ? styles.navLabelActive : styles.navLabelInactive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4DDD4',
    paddingBottom: 20,
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    gap: 4,
  },
  navLabel: {
    fontSize: 12,
  },
  navLabelActive: {
    color: '#3B4D43',
    fontWeight: '600',
  },
  navLabelInactive: {
    color: '#6B726C',
    fontWeight: '400',
  },
});
