import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';

interface AiAnalysisResultScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const AiAnalysisResultScreen: React.FC<AiAnalysisResultScreenProps> = ({ onNext, onBack }) => {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={onBack}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>KISAANU NEXUS</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>{t('aiAnalysisTitle')}</Text>

        {/* Diagnosis Result Card */}
        <View style={styles.resultCard}>
          <Text style={styles.issueText}>{t('aiProblemLabel')}</Text>
          
          {/* Circular Confidence Meter Representation */}
          <View style={styles.meterContainer}>
            <Text style={styles.meterTitle}>{t('aiConfidenceLabel')}</Text>
            <View style={styles.circleContainer}>
              {/* Outer circular indicator */}
              <View style={styles.outerCircle}>
                <View style={styles.innerCircle}>
                  <Text style={styles.confidenceText}>85%</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Recommendations Group */}
          <View style={styles.recommendationGroup}>
            <Text style={styles.recommendationTitle}>सिफारिश / Recommendation</Text>
            <Text style={styles.recommendationText}>{t('aiRecommendationLabel')}</Text>
          </View>
        </View>

        {/* Action Button: OK */}
        <TouchableOpacity activeOpacity={0.85} style={styles.okBtn} onPress={onNext}>
          <Text style={styles.okBtnText}>{t('okBtnLabel')}</Text>
        </TouchableOpacity>
      </ScrollView>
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
    fontSize: 16,
    fontWeight: '900',
    color: '#1E5E2F',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1B3B22',
    textAlign: 'center',
    marginBottom: 20,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 24,
  },
  issueText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E5E2F',
    textAlign: 'center',
    marginBottom: 20,
  },
  meterContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  meterTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#657766',
    marginBottom: 16,
    letterSpacing: 0.6,
  },
  circleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#E8F5E9',
    borderTopColor: '#4CAF50', // Highlighted portion
    borderRightColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confidenceText: {
    fontSize: 26,
    fontWeight: '900',
    color: '#1E5E2F',
  },
  divider: {
    height: 1,
    backgroundColor: '#E6EFE7',
    marginVertical: 20,
  },
  recommendationGroup: {
    backgroundColor: '#F9FBF9',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  recommendationTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1E5E2F',
    marginBottom: 6,
  },
  recommendationText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3B22',
    lineHeight: 20,
  },
  okBtn: {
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
    marginBottom: 30,
  },
  okBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
