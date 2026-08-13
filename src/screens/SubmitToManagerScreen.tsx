import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

interface SubmitToManagerScreenProps {
  onHome: () => void;
}

export const SubmitToManagerScreen: React.FC<SubmitToManagerScreenProps> = ({ onHome }) => {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <View style={{ height: 48 }} />

        <View style={styles.contentContainer}>
          {/* Green check badge */}
          <View style={styles.checkOuterCircle}>
            <View style={styles.checkInnerCircle}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
          </View>

          {/* Success message */}
          <Text style={styles.successTitle}>{t('reportSubmittedSuccess')}</Text>
        </View>

        {/* Action Button: Go to Dashboard */}
        <TouchableOpacity activeOpacity={0.85} style={styles.dashboardBtn} onPress={onHome}>
          <Text style={styles.dashboardBtnText}>{t('backToDashboardBtn')}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F5F7F5',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60,
  },
  checkOuterCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  checkInnerCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#1E5E2F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIcon: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '900',
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1B3B22',
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: 16,
  },
  dashboardBtn: {
    height: 52,
    backgroundColor: '#1E5E2F',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E5E2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 10,
  },
  dashboardBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
