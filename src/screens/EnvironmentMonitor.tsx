import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LineChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/Feather';
import { BottomNav } from '../components/BottomNav';
import { PushNotification } from '../components/PushNotification';

const { width } = Dimensions.get('window');

const chartData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
  datasets: [
    {
      data: [23.5, 23.8, 24.2, 24.6, 24.4, 24.0],
      color: (opacity = 1) => `rgba(115, 173, 119, ${opacity})`,
      strokeWidth: 3,
    },
    {
      data: [85, 86, 87, 88, 87, 86],
      color: (opacity = 1) => `rgba(240, 165, 82, ${opacity})`,
      strokeWidth: 3,
    },
  ],
};

export function EnvironmentMonitor({ navigation }: any) {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setShowNotification(true), 2000);
    const hideTimer = setTimeout(() => setShowNotification(false), 4000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Push Notification */}
      {showNotification && (
        <View style={styles.notificationContainer}>
          <PushNotification onPress={() => navigation.navigate('AlertDetails')} />
        </View>
      )}

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="arrow-left" size={20} color="#272A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Environment Monitor</Text>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Icon name="settings" size={20} color="#272A2E" />
        </TouchableOpacity>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View>
              <Text style={styles.statusLabel}>Bag ID</Text>
              <Text style={styles.statusValue}>BAG-1024</Text>
            </View>
            <View style={styles.connectedBadge}>
              <View style={styles.connectedDot} />
              <Text style={styles.connectedText}>Connected</Text>
            </View>
          </View>
          <View style={styles.statusTime}>
            <Icon name="clock" size={14} color="#6B726C" />
            <Text style={styles.statusTimeText}>Last updated: Today, 9:41 AM</Text>
          </View>
        </View>

        {/* Metric Cards */}
        <View style={styles.metricsContainer}>
          {/* Temperature */}
          <View style={styles.metricCard}>
            <View style={[styles.metricIcon, { backgroundColor: 'rgba(115, 173, 119, 0.1)' }]}>
              <Icon name="thermometer" size={24} color="#73AD77" />
            </View>
            <Text style={styles.metricLabel}>TEMPERATURE</Text>
            <Text style={styles.metricValue}>24.6°C</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: '#73AD77' }]} />
              <Text style={[styles.statusText, { color: '#73AD77' }]}>Normal</Text>
            </View>
          </View>

          {/* Humidity */}
          <View style={styles.metricCard}>
            <View style={[styles.metricIcon, { backgroundColor: 'rgba(240, 165, 82, 0.1)' }]}>
              <Icon name="droplet" size={24} color="#F0A552" />
            </View>
            <Text style={styles.metricLabel}>HUMIDITY</Text>
            <Text style={styles.metricValue}>87%</Text>
            <View style={styles.statusBadge}>
              <View style={[styles.statusDot, { backgroundColor: '#F0A552' }]} />
              <Text style={[styles.statusText, { color: '#F0A552' }]}>High</Text>
            </View>
          </View>
        </View>

        {/* Trend Section */}
        <View style={styles.trendCard}>
          <View style={styles.trendHeader}>
            <Text style={styles.cardTitle}>Environment Trend</Text>
            <View style={styles.dropdown}>
              <Text style={styles.dropdownText}>Last 24 Hours</Text>
              <Icon name="chevron-down" size={14} color="#6B726C" />
            </View>
          </View>

          <LineChart
            data={chartData}
            width={width - 48}
            height={200}
            chartConfig={{
              backgroundColor: '#ffffff',
              backgroundGradientFrom: '#ffffff',
              backgroundGradientTo: '#ffffff',
              decimalPlaces: 1,
              color: (opacity = 1) => `rgba(59, 77, 67, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(107, 114, 108, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: '4',
                strokeWidth: '2',
              },
            }}
            bezier
            style={styles.chart}
          />
        </View>

        {/* Ideal Range */}
        <View style={styles.rangeCard}>
          <Text style={styles.cardTitle}>Ideal Range</Text>

          {/* Temperature Range */}
          <View style={styles.rangeItem}>
            <View style={styles.rangeHeader}>
              <View style={styles.rangeIconContainer}>
                <View style={styles.rangeIcon}>
                  <Icon name="thermometer" size={16} color="#73AD77" />
                </View>
                <Text style={styles.rangeName}>Temperature</Text>
              </View>
              <Text style={styles.rangeValue}>20°C - 28°C</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '57%', backgroundColor: '#73AD77' }]} />
            </View>
          </View>

          {/* Humidity Range */}
          <View style={styles.rangeItem}>
            <View style={styles.rangeHeader}>
              <View style={styles.rangeIconContainer}>
                <View style={styles.rangeIcon}>
                  <Icon name="droplet" size={16} color="#F0A552" />
                </View>
                <Text style={styles.rangeName}>Humidity</Text>
              </View>
              <Text style={styles.rangeValue}>70% - 90%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '85%', backgroundColor: '#F0A552' }]} />
            </View>
          </View>
        </View>

        {/* Device Info */}
        <View style={styles.deviceCard}>
          <Text style={styles.cardTitle}>Device Info</Text>

          <View style={styles.deviceItem}>
            <Text style={styles.deviceLabel}>Sensor ID</Text>
            <Text style={styles.deviceValue}>SEN-8891</Text>
          </View>

          <View style={styles.deviceItem}>
            <View style={styles.locationLabel}>
              <Icon name="map-pin" size={14} color="#6B726C" />
              <Text style={styles.deviceLabel}>Location</Text>
            </View>
            <Text style={styles.deviceValue}>Rack A - Row 3 - Shelf 2</Text>
          </View>

          <View style={styles.deviceItem}>
            <Text style={styles.deviceLabel}>Battery</Text>
            <View style={styles.batteryContainer}>
              <View style={styles.batteryBar}>
                <View style={[styles.batteryFill, { width: '87%' }]} />
              </View>
              <Text style={styles.batteryText}>87%</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav active="monitor" navigation={navigation} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBFAF7',
  },
  notificationContainer: {
    position: 'absolute',
    top: 70,
    left: 16,
    right: 16,
    zIndex: 50,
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
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusLabel: {
    fontSize: 12,
    color: '#6B726C',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#272A2E',
  },
  connectedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(115, 173, 119, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
  },
  connectedDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#73AD77',
  },
  connectedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#73AD77',
  },
  statusTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusTimeText: {
    fontSize: 12,
    color: '#6B726C',
  },
  metricsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  metricIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  metricLabel: {
    fontSize: 10,
    color: '#6B726C',
    marginBottom: 8,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#272A2E',
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(115, 173, 119, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  trendCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  trendHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#272A2E',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FBFAF7',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    gap: 8,
  },
  dropdownText: {
    fontSize: 12,
    color: '#6B726C',
    fontWeight: '500',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  rangeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  rangeItem: {
    marginTop: 16,
  },
  rangeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  rangeIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rangeIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(115, 173, 119, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#272A2E',
  },
  rangeValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B726C',
  },
  progressBar: {
    width: '100%',
    height: 12,
    backgroundColor: 'rgba(228, 221, 212, 0.5)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  deviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  deviceLabel: {
    fontSize: 14,
    color: '#6B726C',
    fontWeight: '500',
  },
  locationLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deviceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#272A2E',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  batteryBar: {
    width: 96,
    height: 8,
    backgroundColor: 'rgba(228, 221, 212, 0.5)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  batteryFill: {
    height: '100%',
    backgroundColor: '#73AD77',
    borderRadius: 4,
  },
  batteryText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#73AD77',
  },
});
