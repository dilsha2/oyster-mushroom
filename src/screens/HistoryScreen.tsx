import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import { BottomNav } from '../components/BottomNav';

const historyItems = [
  {
    id: '1',
    bagId: 'BAG-1024',
    title: 'Humidity High',
    location: 'Rack A - Row 3 - Shelf 2',
    time: 'Today, 9:30 AM',
    severity: 'critical',
  },
  {
    id: '2',
    bagId: 'BAG-1007',
    title: 'Temperature High',
    location: 'Rack B - Row 1 - Shelf 1',
    time: 'Today, 8:45 AM',
    severity: 'critical',
  },
  {
    id: '3',
    bagId: 'BAG-1005',
    title: 'Environment Normal',
    location: 'Rack B - Row 2 - Shelf 2',
    time: 'Today, 7:20 AM',
    severity: 'normal',
  },
  {
    id: '4',
    bagId: 'BAG-1011',
    title: 'Humidity Rising',
    location: 'Rack A - Row 2 - Shelf 1',
    time: 'Yesterday, 11:50 PM',
    severity: 'warning',
  },
  {
    id: '5',
    bagId: 'BAG-1003',
    title: 'Temperature Normal',
    location: 'Rack C - Row 1 - Shelf 3',
    time: 'Yesterday, 10:20 PM',
    severity: 'normal',
  },
  {
    id: '6',
    bagId: 'BAG-1008',
    title: 'Humidity Normal',
    location: 'Rack B - Row 3 - Shelf 1',
    time: 'Yesterday, 9:15 PM',
    severity: 'normal',
  },
];

const getSeverityConfig = (severity: string) => {
  switch (severity) {
    case 'critical':
      return {
        iconBg: 'rgba(216, 73, 69, 0.1)',
        iconColor: '#D84945',
        iconName: 'alert-circle',
      };
    case 'warning':
      return {
        iconBg: 'rgba(240, 165, 82, 0.1)',
        iconColor: '#F0A552',
        iconName: 'alert-triangle',
      };
    default:
      return {
        iconBg: 'rgba(115, 173, 119, 0.1)',
        iconColor: '#73AD77',
        iconName: 'check-circle',
      };
  }
};

export function HistoryScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft} />
        <Text style={styles.headerTitle}>History</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="calendar" size={20} color="#272A2E" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Icon
            name="search"
            size={16}
            color="#6B726C"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by Bag ID"
            placeholderTextColor="#6B726C"
          />
        </View>

        {/* Date Filter */}
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Today</Text>
          <Icon name="chevron-down" size={16} color="#272A2E" />
        </TouchableOpacity>

        {/* History List */}
        {historyItems.map((item) => {
          const config = getSeverityConfig(item.severity);

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.historyCard}
              activeOpacity={0.7}
            >
              <View style={styles.historyContent}>
                <View style={[styles.historyIcon, { backgroundColor: config.iconBg }]}>
                  <Icon name={config.iconName} size={20} color={config.iconColor} />
                </View>

                <View style={styles.historyDetails}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.historyBagId}>{item.bagId}</Text>
                    <Icon name="chevron-right" size={20} color="#6B726C" />
                  </View>
                  <Text style={styles.historyTitle}>{item.title}</Text>
                  <Text style={styles.historyLocation}>{item.location}</Text>
                  <Text style={styles.historyTime}>{item.time}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav active="history" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBFAF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerLeft: {
    width: 40,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#272A2E',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#272A2E',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
  },
  filterText: {
    fontSize: 14,
    color: '#272A2E',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  historyContent: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyDetails: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  historyBagId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#272A2E',
  },
  historyTitle: {
    fontSize: 14,
    color: '#272A2E',
    marginBottom: 4,
  },
  historyLocation: {
    fontSize: 12,
    color: '#6B726C',
    marginBottom: 4,
  },
  historyTime: {
    fontSize: 12,
    color: '#6B726C',
  },
});
