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

export function AlertDetails({ navigation, route }: any) {
  const { alert } = route?.params || {
    alert: {
      title: 'High Humidity Detected',
      bagId: 'BAG-1024',
      location: 'Rack A - Row 3 - Shelf 2',
      time: 'Today, 9:30 AM',
    },
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-left" size={20} color="#272A2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alert Details</Text>
        <View style={styles.iconButton} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Alert Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconGlow} />
          <View style={styles.iconCircle}>
            <Icon name="alert-circle" size={56} color="#FFFFFF" />
          </View>
        </View>

        {/* Alert Title */}
        <Text style={styles.title}>High Humidity Detected</Text>

        {/* Status Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>CRITICAL</Text>
          </View>
        </View>

        {/* Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Bag ID</Text>
            <Text style={styles.detailValue}>BAG-1024</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Location</Text>
            <Text style={[styles.detailValue, styles.textRight]}>
              Rack A - Row 3 - Shelf 2
            </Text>
          </View>

          <View style={[styles.detailItem, styles.highlightItem]}>
            <Text style={styles.detailLabel}>Current Humidity</Text>
            <Text style={[styles.detailValue, styles.criticalText]}>92%</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Ideal Range</Text>
            <Text style={styles.detailValue}>70% - 90%</Text>
          </View>

          <View style={[styles.detailItem, { borderBottomWidth: 0 }]}>
            <View style={styles.timeLabel}>
              <Icon name="clock" size={14} color="#6B726C" />
              <Text style={styles.detailLabel}>Time</Text>
            </View>
            <Text style={styles.detailValue}>Today, 9:30 AM</Text>
          </View>
        </View>

        {/* Recommendation Card */}
        <View style={styles.recommendationCard}>
          <View style={styles.recommendationHeader}>
            <View style={styles.recommendationIcon}>
              <Icon name="info" size={20} color="#F0A552" />
            </View>
            <Text style={styles.recommendationTitle}>Recommendation</Text>
          </View>
          <Text style={styles.recommendationText}>
            Please check ventilation, reduce moisture, and inspect the mushroom bag
            environment immediately.
          </Text>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity style={styles.primaryButton} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Mark as Resolved</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Monitor')}
        >
          <Text style={styles.secondaryButtonText}>View Bag Monitor</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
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
  iconContainer: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 24,
    position: 'relative',
  },
  iconGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(216, 73, 69, 0.2)',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: '#D84945',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#D84945',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#272A2E',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 32,
  },
  badgeContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  badge: {
    backgroundColor: 'rgba(216, 73, 69, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(216, 73, 69, 0.2)',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D84945',
    letterSpacing: 0.5,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    marginBottom: 12,
  },
  highlightItem: {
    backgroundColor: 'rgba(216, 73, 69, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(216, 73, 69, 0.1)',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6B726C',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#272A2E',
  },
  criticalText: {
    fontSize: 18,
    color: '#D84945',
    fontWeight: 'bold',
  },
  textRight: {
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  timeLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recommendationCard: {
    backgroundColor: 'rgba(240, 165, 82, 0.1)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 32,
    borderWidth: 2,
    borderColor: 'rgba(240, 165, 82, 0.3)',
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  recommendationIcon: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: 'rgba(240, 165, 82, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#272A2E',
  },
  recommendationText: {
    fontSize: 14,
    color: '#272A2E',
    lineHeight: 22,
    paddingLeft: 44,
  },
  primaryButton: {
    backgroundColor: '#3B4D43',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#3B4D43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E4DDD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3B4D43',
  },
});
