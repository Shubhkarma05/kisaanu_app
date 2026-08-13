import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { Header } from '../components/Header';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface PhotoAgentDashboardScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
}

export const PhotoAgentDashboardScreen: React.FC<PhotoAgentDashboardScreenProps> = ({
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
          <Text style={styles.greetingTitle}>{t('photoAgentWelcome')}</Text>
          <Text style={styles.dateSubtext}>{t('todaysDate')}</Text>
        </View>

        {/* Counts List */}
        <View style={styles.listContainer}>
          {/* Card 1: Today's Tasks */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.taskCard}
            onPress={() => onNavigate(23)} // Go to photo capture flow
          >
            <Text style={styles.cardText}>{t('todayTasksCountLabel')}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>

          {/* Card 2: Today's Recordings */}
          <View style={styles.taskCard}>
            <Text style={styles.cardText}>{t('todayRecordingsLabel')}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>0</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('quickActionsLabel')}</Text>
        </View>

        {/* Quick Actions Row */}
        <View style={styles.quickActionsRow}>
          {/* Voice Record Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.quickActionBtn}
            onPress={() => onTabSelect('Voice')}
          >
            <View style={styles.actionIconCircleBlue}>
              <Text style={styles.actionIconEmoji}>🎙️</Text>
            </View>
            <Text style={styles.quickActionText}>{t('newVoiceRecordLabel')}</Text>
          </TouchableOpacity>

          {/* Photo Capture Button */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.quickActionBtn}
            onPress={() => onNavigate(23)} // Go to photo capture
          >
            <View style={styles.actionIconCirclePurple}>
              <Text style={styles.actionIconEmoji}>📷</Text>
            </View>
            <Text style={styles.quickActionText}>{t('newPhotoCaptureLabel')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNavBar activeTab="Home" onSelectTab={onTabSelect} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F5F7F5',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  greetingSection: {
    marginBottom: 24,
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
    fontWeight: '500',
  },
  listContainer: {
    marginBottom: 24,
  },
  taskCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  cardText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B3B22',
  },
  badge: {
    backgroundColor: '#F3E5F5',
    borderColor: '#E1BEE7',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#7B1FA2',
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#657766',
    letterSpacing: 0.8,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionBtn: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIconCircleBlue: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionIconCirclePurple: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionIconEmoji: {
    fontSize: 22,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1B3B22',
  },
});
