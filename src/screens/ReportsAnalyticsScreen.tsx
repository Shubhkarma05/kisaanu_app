import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface ReportsAnalyticsScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
}

type PeriodType = 'daily' | 'weekly' | 'monthly';

export const ReportsAnalyticsScreen: React.FC<ReportsAnalyticsScreenProps> = ({
  onNavigate,
  onTabSelect,
}) => {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<PeriodType>('daily');

  // Custom mock data for bar chart
  const barData = [
    { label: 'Mon', height: 40 },
    { label: 'Tue', height: 70 },
    { label: 'Wed', height: 50 },
    { label: 'Thu', height: 90 },
    { label: 'Fri', height: 60 },
    { label: 'Sat', height: 80 },
    { label: 'Sun', height: 65 },
  ];

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => onNavigate(28)}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('managerReports')}</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Tabs / Filters */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, period === 'daily' && styles.tabButtonActive]}
          onPress={() => setPeriod('daily')}
        >
          <Text style={[styles.tabButtonText, period === 'daily' && styles.tabButtonTextActive]}>
            {t('managerDailyTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, period === 'weekly' && styles.tabButtonActive]}
          onPress={() => setPeriod('weekly')}
        >
          <Text style={[styles.tabButtonText, period === 'weekly' && styles.tabButtonTextActive]}>
            {t('managerWeeklyTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, period === 'monthly' && styles.tabButtonActive]}
          onPress={() => setPeriod('monthly')}
        >
          <Text style={[styles.tabButtonText, period === 'monthly' && styles.tabButtonTextActive]}>
            {t('managerMonthlyTab')}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Card 1: Task Progress (Pie Chart representations) */}
        <View style={styles.chartCard}>
          <Text style={styles.chartCardTitle}>{t('managerTaskProgress')}</Text>
          
          <View style={styles.pieContainer}>
            {/* Custom Pie Chart visualization */}
            <View style={styles.pieCircle}>
              {/* Completed Slice - Green (Top and Right) */}
              <View style={styles.completedHalfRing} />
              {/* Pending Slice - Blue (Bottom and Left) */}
              <View style={styles.pendingHalfRing} />
              
              <View style={styles.pieInnerHole}>
                <Text style={styles.pieCenterText}>24</Text>
                <Text style={styles.pieCenterSub}>Tasks</Text>
              </View>
            </View>

            {/* Chart Legends */}
            <View style={styles.legendContainer}>
              <View style={styles.legendItem}>
                <View style={[styles.legendIndicator, { backgroundColor: '#4CAF50' }]} />
                <View>
                  <Text style={styles.legendLabel}>{t('managerCompleted')}</Text>
                  <Text style={styles.legendValue}>16 (66%)</Text>
                </View>
              </View>

              <View style={styles.legendItem}>
                <View style={[styles.legendIndicator, { backgroundColor: '#2196F3' }]} />
                <View>
                  <Text style={styles.legendLabel}>{t('managerPending')}</Text>
                  <Text style={styles.legendValue}>8 (33%)</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Card 2: Crop Health (Bar Chart representations) */}
        <View style={styles.chartCard}>
          <Text style={styles.chartCardTitle}>{t('managerCropHealth')}</Text>

          <View style={styles.barChartContainer}>
            <View style={styles.barsArea}>
              {barData.map((item, index) => (
                <View key={index} style={styles.barColumn}>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: `${item.height}%` }]} />
                  </View>
                  <Text style={styles.barLabel}>{item.label}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity activeOpacity={0.8} style={styles.detailsBtn}>
          <Text style={styles.detailsBtnText}>{t('managerViewDetailedReport')}</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNavBar activeTab="Attendance" onSelectTab={onTabSelect} userRole="manager" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F5F7F5',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 8,
    height: 48,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E5E2F',
    textAlign: 'center',
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#E6EFE7',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabButtonActive: {
    backgroundColor: '#E8F5E9',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#657766',
  },
  tabButtonTextActive: {
    color: '#1E5E2F',
    fontWeight: '900',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 80,
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  chartCardTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1B3B22',
    marginBottom: 16,
  },
  pieContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  pieCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: '#FFFFFF',
    borderWidth: 10,
    borderColor: '#2196F3', // Default base representing the 33% slice
  },
  completedHalfRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 10,
    borderColor: 'transparent',
    borderTopColor: '#4CAF50',
    borderRightColor: '#4CAF50',
    borderBottomColor: '#4CAF50', // Coverage representing 66%
    transform: [{ rotate: '-45deg' }],
  },
  pendingHalfRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 10,
    borderColor: 'transparent',
    borderLeftColor: '#2196F3',
    transform: [{ rotate: '45deg' }],
  },
  pieInnerHole: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pieCenterText: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1B3B22',
  },
  pieCenterSub: {
    fontSize: 10,
    color: '#657766',
    fontWeight: '700',
  },
  legendContainer: {
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  legendIndicator: {
    width: 12,
    height: 12,
    borderRadius: 3,
    marginRight: 10,
  },
  legendLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#657766',
  },
  legendValue: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1B3B22',
    marginTop: 2,
  },
  barChartContainer: {
    paddingVertical: 8,
  },
  barsArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 140,
    paddingHorizontal: 8,
    borderBottomWidth: 1.5,
    borderBottomColor: '#E6EFE7',
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 16,
    height: 110,
    backgroundColor: '#F5F7F5',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  barFill: {
    backgroundColor: '#1E5E2F',
    borderRadius: 8,
  },
  barLabel: {
    fontSize: 10,
    color: '#657766',
    fontWeight: '700',
    marginTop: 6,
  },
  detailsBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#1E5E2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
    shadowColor: '#1E5E2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  detailsBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
