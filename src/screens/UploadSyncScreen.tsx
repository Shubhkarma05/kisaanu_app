import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

interface UploadSyncScreenProps {
  onNext: () => void;
}

export const UploadSyncScreen: React.FC<UploadSyncScreenProps> = ({ onNext }) => {
  const { t } = useLanguage();

  useEffect(() => {
    // Simulate upload progress completion and auto-navigate after 2 seconds
    const timer = setTimeout(() => {
      onNext();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <View style={{ height: 48 }} />

        <View style={styles.contentContainer}>
          {/* Cloud Upload Icon */}
          <View style={styles.cloudWrapper}>
            <Text style={styles.cloudEmoji}>☁️</Text>
            <View style={styles.arrowBadge}>
              <Text style={styles.arrowIcon}>↑</Text>
            </View>
          </View>

          {/* Upload Status */}
          <Text style={styles.statusTitle}>{t('uploadingStatusLabel')}</Text>
          <Text style={styles.progressLabel}>{t('uploadProgressLabel')}</Text>

          {/* Progress Bar Container */}
          <View style={styles.progressBarBg}>
            <View style={styles.progressBarFill} />
          </View>
          <Text style={styles.progressPercentage}>66%</Text>
        </View>

        {/* Offline Sync Notice at the bottom */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>{t('offlineSyncNotice')}</Text>
        </View>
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
    paddingBottom: 40,
  },
  cloudWrapper: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 24,
  },
  cloudEmoji: {
    fontSize: 96,
    color: '#1E5E2F',
  },
  arrowBadge: {
    position: 'absolute',
    bottom: 24,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1E5E2F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F5F7F5',
  },
  arrowIcon: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1B3B22',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#657766',
    marginBottom: 20,
  },
  progressBarBg: {
    width: '80%',
    height: 10,
    backgroundColor: '#E6EFE7',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    width: '66%',
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  progressPercentage: {
    fontSize: 13,
    fontWeight: '900',
    color: '#1E5E2F',
  },
  footerContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#657766',
    textAlign: 'center',
    lineHeight: 18,
    fontWeight: '700',
  },
});
