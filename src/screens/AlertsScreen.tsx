import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface AlertsScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
}

interface AlertItem {
  id: string;
  type: 'danger' | 'warning' | 'info';
  titleKey: string;
  location?: string;
  time: string;
}

export const AlertsScreen: React.FC<AlertsScreenProps> = ({ onNavigate, onTabSelect }) => {
  const { t } = useLanguage();

  const alertsList: AlertItem[] = [
    {
      id: '1',
      type: 'danger',
      titleKey: 'managerAlertIrrigation',
      location: 'उत्तर भाग (North Area)',
      time: '10m ago',
    },
    {
      id: '2',
      type: 'warning',
      titleKey: 'managerAlertPest',
      location: 'पश्चिम भाग (West Area)',
      time: '25m ago',
    },
    {
      id: '3',
      type: 'info',
      titleKey: 'managerAlertWeather',
      time: '1h ago',
    },
  ];

  const getAlertStyle = (type: 'danger' | 'warning' | 'info') => {
    switch (type) {
      case 'danger':
        return {
          icon: '🛑',
          bg: '#FFEBEE',
          border: '#FFCDD2',
          iconColor: '#D32F2F',
        };
      case 'warning':
        return {
          icon: '⚠️',
          bg: '#FFF8E1',
          border: '#FFE082',
          iconColor: '#F57F17',
        };
      case 'info':
        return {
          icon: '🌧️',
          bg: '#E3F2FD',
          border: '#BBDEFB',
          iconColor: '#0D47A1',
        };
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => onNavigate(28)}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('managerAlerts')}</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {alertsList.map((alert) => {
          const style = getAlertStyle(alert.type);
          return (
            <View key={alert.id} style={[styles.alertCard, { backgroundColor: style.bg, borderColor: style.border }]}>
              <View style={styles.alertHeader}>
                <View style={styles.iconTitleWrapper}>
                  <Text style={styles.alertIcon}>{style.icon}</Text>
                  <View style={styles.textContainer}>
                    <Text style={[styles.alertTitle, { color: '#1B3B22' }]}>{t(alert.titleKey)}</Text>
                    {alert.location && (
                      <Text style={styles.alertLocation}>Location: {alert.location}</Text>
                    )}
                  </View>
                </View>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
            </View>
          );
        })}

        {/* View All Alerts Button */}
        <TouchableOpacity activeOpacity={0.8} style={styles.viewAllBtn}>
          <Text style={styles.viewAllBtnText}>{t('managerViewAllAlerts')}</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNavBar activeTab="Voice" onSelectTab={onTabSelect} userRole="manager" />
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 80,
  },
  alertCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconTitleWrapper: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'flex-start',
  },
  alertIcon: {
    fontSize: 24,
    marginRight: 12,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
    paddingRight: 8,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
  },
  alertLocation: {
    fontSize: 12,
    color: '#657766',
    fontWeight: '700',
    marginTop: 4,
  },
  alertTime: {
    fontSize: 11,
    fontWeight: '700',
    color: '#78909C',
    marginTop: 4,
  },
  viewAllBtn: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#1E5E2F',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: '#FFFFFF',
  },
  viewAllBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E5E2F',
  },
});
