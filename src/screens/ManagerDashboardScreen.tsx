import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Header } from '../components/Header';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface ManagerDashboardScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
}

export const ManagerDashboardScreen: React.FC<ManagerDashboardScreenProps> = ({
  onNavigate,
  onTabSelect,
}) => {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeContainer}>
      <Header
        onNavigateProfile={() => onTabSelect('Profile')}
        onLogout={() => onNavigate(1)}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <View style={styles.greetingSection}>
          <Text style={styles.greetingTitle}>{t('managerWelcome')}</Text>
          <Text style={styles.dateSubtext}>{t('todaysDate')}</Text>
        </View>

        {/* 3-Column Metric Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCardBlue}>
            <Text style={styles.statLabelBlue}>{t('managerTotalTasks')}</Text>
            <Text style={styles.statValueBlue}>24</Text>
          </View>
          <View style={styles.statCardGreen}>
            <Text style={styles.statLabelGreen}>{t('managerCompleted')}</Text>
            <Text style={styles.statValueGreen}>16</Text>
          </View>
          <View style={styles.statCardRed}>
            <Text style={styles.statLabelRed}>{t('managerPending')}</Text>
            <Text style={styles.statValueRed}>8</Text>
          </View>
        </View>

        {/* Shortcuts Row */}
        <View style={styles.shortcutsRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.shortcutCard}
            onPress={() => onTabSelect('Tasks')}
          >
            <View style={styles.shortcutIconCircleBlue}>
              <Text style={styles.shortcutIcon}>👥</Text>
            </View>
            <Text style={styles.shortcutText}>{t('managerEmployees')}</Text>
            <Text style={styles.shortcutSubtext}>16 Active</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.shortcutCard}
            onPress={() => onTabSelect('Voice')} // Voice tab represents Alerts for Manager
          >
            <View style={styles.shortcutIconCircleRed}>
              <Text style={styles.shortcutIcon}>⚠️</Text>
            </View>
            <Text style={styles.shortcutText}>{t('managerAlerts')}</Text>
            <Text style={styles.shortcutSubtextRed}>3 Critical</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('managerQuickActions')}</Text>
        </View>

        {/* Quick Actions List */}
        <View style={styles.quickActionsList}>
          {/* Action 1: Task Management */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionItem}
            onPress={() => onTabSelect('Tasks')}
          >
            <View style={styles.actionIconWrapper}>
              <Text style={styles.actionEmoji}>📋</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionItemTitle}>{t('managerTaskMgmt')}</Text>
              <Text style={styles.actionItemDesc}>Assign, edit and manage field jobs</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          {/* Action 2: Employees Management */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionItem}
            onPress={() => {}}
          >
            <View style={styles.actionIconWrapper}>
              <Text style={styles.actionEmoji}>👷</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionItemTitle}>{t('managerEmployees')}</Text>
              <Text style={styles.actionItemDesc}>View attendance and performance logs</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>

          {/* Action 3: Reports */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionItem}
            onPress={() => onTabSelect('Attendance')} // Attendance tab maps to Reports
          >
            <View style={styles.actionIconWrapper}>
              <Text style={styles.actionEmoji}>📊</Text>
            </View>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionItemTitle}>{t('managerReports')}</Text>
              <Text style={styles.actionItemDesc}>Analytics of completed tasks & yields</Text>
            </View>
            <Text style={styles.rightArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNavBar activeTab="Home" onSelectTab={onTabSelect} userRole="manager" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F5F7F5',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  greetingSection: {
    marginBottom: 20,
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1B3B22',
  },
  dateSubtext: {
    fontSize: 13,
    color: '#657766',
    marginTop: 4,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCardBlue: {
    width: '31%',
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BBDEFB',
  },
  statLabelBlue: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0D47A1',
    textAlign: 'center',
    marginBottom: 6,
  },
  statValueBlue: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0D47A1',
  },
  statCardGreen: {
    width: '31%',
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  statLabelGreen: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1B5E20',
    textAlign: 'center',
    marginBottom: 6,
  },
  statValueGreen: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1B5E20',
  },
  statCardRed: {
    width: '31%',
    backgroundColor: '#FFEBEE',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  statLabelRed: {
    fontSize: 11,
    fontWeight: '800',
    color: '#B71C1C',
    textAlign: 'center',
    marginBottom: 6,
  },
  statValueRed: {
    fontSize: 24,
    fontWeight: '900',
    color: '#B71C1C',
  },
  shortcutsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  shortcutCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  shortcutIconCircleBlue: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  shortcutIconCircleRed: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFEBEE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  shortcutIcon: {
    fontSize: 20,
  },
  shortcutText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1B3B22',
    marginBottom: 2,
  },
  shortcutSubtext: {
    fontSize: 11,
    fontWeight: '600',
    color: '#657766',
  },
  shortcutSubtextRed: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D32F2F',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#657766',
    letterSpacing: 0.8,
  },
  quickActionsList: {
    marginBottom: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E6EFE7',
  },
  actionIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F5F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  actionEmoji: {
    fontSize: 20,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionItemTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1B3B22',
    marginBottom: 2,
  },
  actionItemDesc: {
    fontSize: 11,
    color: '#657766',
    fontWeight: '500',
  },
  rightArrow: {
    fontSize: 20,
    color: '#B0BEC5',
    fontWeight: '700',
  },
});
