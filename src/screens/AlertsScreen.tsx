import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import { BottomNav } from '../components/BottomNav';

const alerts = [
  {
    id: '1',
    title: 'High Humidity Detected',
    bagId: 'BAG-1024',
    location: 'Rack A - Row 3 - Shelf 2',
    message: 'Humidity is 92%. Immediate action recommended.',
    time: 'Today, 9:30 AM',
    severity: 'critical',
  },
  {
    id: '2',
    title: 'High Temperature Detected',
    bagId: 'BAG-1007',
    location: 'Rack B - Row 1 - Shelf 1',
    message: 'Temperature is 31.2°C. Check ventilation.',
    time: 'Today, 8:45 AM',
    severity: 'critical',
  },
  {
    id: '3',
    title: 'Humidity Rising',
    bagId: 'BAG-1011',
    location: 'Rack A - Row 2 - Shelf 1',
    message: 'Humidity is 88% and increasing.',
    time: 'Today, 7:50 AM',
    severity: 'warning',
  },
  {
    id: '4',
    title: 'Temperature Slightly High',
    bagId: 'BAG-1003',
    location: 'Rack C - Row 1 - Shelf 3',
    message: 'Temperature is 29.5°C.',
    time: 'Yesterday, 11:20 PM',
    severity: 'warning',
  },
  {
    id: '5',
    title: 'Environment Normal',
    bagId: 'BAG-1005',
    location: 'Rack B - Row 2 - Shelf 2',
    message: 'All parameters are within normal range.',
    time: 'Yesterday, 9:15 PM',
    severity: 'normal',
  },
];

const getSeverityConfig = (severity: string) => {
  switch (severity) {
    case 'critical':
      return {
        bgColor: 'rgba(216, 73, 69, 0.05)',
        borderColor: 'rgba(216, 73, 69, 0.2)',
        iconBg: '#D84945',
        iconName: 'alert-circle',
        textColor: '#D84945',
      };
    case 'warning':
      return {
        bgColor: 'rgba(240, 165, 82, 0.05)',
        borderColor: 'rgba(240, 165, 82, 0.2)',
        iconBg: '#F0A552',
        iconName: 'alert-triangle',
        textColor: '#F0A552',
      };
    default:
      return {
        bgColor: 'rgba(115, 173, 119, 0.05)',
        borderColor: 'rgba(115, 173, 119, 0.2)',
        iconBg: '#73AD77',
        iconName: 'check-circle',
        textColor: '#73AD77',
      };
  }
};

export function AlertsScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="arrow-left" size={20} color="#272A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alerts</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="filter" size={20} color="#272A2E" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#D84945' }]}>
              <Icon name="alert-circle" size={20} color="#FFFFFF" />
            </View>
            <Text style={styles.summaryCount}>2</Text>
            <Text style={styles.summaryLabel}>Critical</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#F0A552' }]}>
              <Icon name="alert-triangle" size={20} color="#FFFFFF" />
            </View>
            <Text style={styles.summaryCount}>3</Text>
            <Text style={styles.summaryLabel}>Warning</Text>
          </View>

          <View style={styles.summaryCard}>
            <View style={[styles.summaryIcon, { backgroundColor: '#73AD77' }]}>
              <Icon name="check-circle" size={20} color="#FFFFFF" />
            </View>
            <Text style={styles.summaryCount}>5</Text>
            <Text style={styles.summaryLabel}>Normal</Text>
          </View>
        </View>

        {/* Recent Alerts */}
        <Text style={styles.sectionTitle}>Recent Alerts</Text>

        {alerts.map((alert) => {
          const config = getSeverityConfig(alert.severity);

          return (
            <TouchableOpacity
              key={alert.id}
              style={[
                styles.alertCard,
                {
                  backgroundColor: config.bgColor,
                  borderColor: config.borderColor,
                },
              ]}
              onPress={() => navigation.navigate('AlertDetails', { alert })}
              activeOpacity={0.7}
            >
              <View style={styles.alertContent}>
                <View style={[styles.alertIcon, { backgroundColor: config.iconBg }]}>
                  <Icon name={config.iconName} size={24} color="#FFFFFF" />
                </View>

                <View style={styles.alertDetails}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertMeta}>
                    <Text style={styles.alertBagId}>{alert.bagId}</Text> · {alert.location}
                  </Text>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <View style={styles.alertTime}>
                    <Icon name="clock" size={12} color="#6B726C" />
                    <Text style={styles.alertTimeText}>{alert.time}</Text>
                  </View>
                </View>

                <Icon name="chevron-right" size={20} color="#6B726C" />
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav active="alerts" navigation={navigation} />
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
  summaryContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  summaryCount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#272A2E',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 10,
    color: '#6B726C',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#272A2E',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  alertCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 12,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  alertIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertDetails: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#272A2E',
    marginBottom: 6,
  },
  alertMeta: {
    fontSize: 12,
    color: '#6B726C',
    marginBottom: 6,
  },
  alertBagId: {
    fontWeight: 'bold',
    color: '#272A2E',
  },
  alertMessage: {
    fontSize: 14,
    color: 'rgba(39, 42, 46, 0.8)',
    marginBottom: 10,
    lineHeight: 20,
  },
  alertTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  alertTimeText: {
    fontSize: 12,
    color: '#6B726C',
  },
});
