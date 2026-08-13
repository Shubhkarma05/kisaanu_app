import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';

interface TaskProofReviewScreenProps {
  onNavigate: (screenId: number) => void;
}

export const TaskProofReviewScreen: React.FC<TaskProofReviewScreenProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const handleApprove = () => {
    Alert.alert(
      t('managerApproveBtn'),
      t('hi') ? 'कार्य स्वीकृत कर दिया गया है।' : 'Task has been successfully approved.',
      [{ text: t('okBtnLabel'), onPress: () => onNavigate(29) }]
    );
  };

  const handleReject = () => {
    Alert.alert(
      t('managerRejectBtn'),
      t('hi') ? 'कार्य अस्वीकृत कर दिया गया है।' : 'Task has been rejected.',
      [{ text: t('okBtnLabel'), onPress: () => onNavigate(29) }]
    );
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => onNavigate(29)}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('managerTaskDetails')}</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Task Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.detailsHeader}>
            <Text style={styles.taskTitle}>सिंचाई (Irrigation)</Text>
            <View style={styles.submittedBadge}>
              <Text style={styles.submittedText}>{t('managerSubmittedBadge')}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Zone/Area:</Text>
            <Text style={styles.detailValue}>उत्तर भाग (North Area)</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Assigned Labour:</Text>
            <Text style={styles.detailValue}>सुरेश (Suresh)</Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Date & Time:</Text>
            <Text style={styles.detailValue}>26 Jun, 08:00 AM</Text>
          </View>
        </View>

        {/* Section: Proofs */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('managerProofsLabel')}</Text>
        </View>

        {/* Photo & Audio Proof row */}
        <View style={styles.proofsContainer}>
          <View style={styles.thumbnailsRow}>
            {/* Photo 1 */}
            <View style={styles.mockPhotoCard}>
              <Text style={styles.photoEmoji}>🌾</Text>
              <Text style={styles.photoLabel}>Field photo 1</Text>
            </View>

            {/* Photo 2 */}
            <View style={styles.mockPhotoCard}>
              <Text style={styles.photoEmoji}>🌱</Text>
              <Text style={styles.photoLabel}>Field photo 2</Text>
            </View>
          </View>

          {/* Voice Proof player block */}
          <View style={styles.voiceNoteCard}>
            <View style={styles.playIconCircle}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
            <View style={styles.waveformContainer}>
              <Text style={styles.waveform}>ııııllılılilılilııılıııll</Text>
              <Text style={styles.duration}>00:08</Text>
            </View>
          </View>
        </View>

        {/* Section: Location */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('managerLocationLabel')}</Text>
        </View>

        {/* Map Mock container */}
        <View style={styles.mapCard}>
          <View style={styles.mapBackground}>
            <View style={styles.mapGridLineH1} />
            <View style={styles.mapGridLineH2} />
            <View style={styles.mapGridLineV1} />
            <View style={styles.mapGridLineV2} />
            
            <View style={styles.pinWrapper}>
              <Text style={styles.mapPin}>📍</Text>
              <View style={styles.pinRadarRing} />
            </View>
          </View>
          <View style={styles.mapMetaContainer}>
            <Text style={styles.mapTitleText}>Sector 4B, Kisaanu Farm</Text>
            <Text style={styles.mapCoordinates}>18.5204° N, 73.8567° E</Text>
          </View>
        </View>
      </ScrollView>

      {/* Approve & Reject Action Row */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.actionBtn, styles.approveBtn]}
          onPress={handleApprove}
        >
          <Text style={styles.approveBtnText}>{t('managerApproveBtn')}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.actionBtn, styles.rejectBtn]}
          onPress={handleReject}
        >
          <Text style={styles.rejectBtnText}>{t('managerRejectBtn')}</Text>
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
    paddingBottom: 100,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7F5',
    paddingBottom: 10,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '900',
    color: '#1B3B22',
  },
  submittedBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  submittedText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#2E7D32',
  },
  detailItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    width: 120,
    fontSize: 13,
    fontWeight: '700',
    color: '#657766',
  },
  detailValue: {
    flex: 1,
    fontSize: 13,
    fontWeight: '800',
    color: '#1B3B22',
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#657766',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  proofsContainer: {
    marginBottom: 20,
  },
  thumbnailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  mockPhotoCard: {
    width: '48%',
    height: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoEmoji: {
    fontSize: 34,
    marginBottom: 8,
  },
  photoLabel: {
    fontSize: 11,
    color: '#657766',
    fontWeight: '700',
  },
  voiceNoteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E6EFE7',
  },
  playIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  playIcon: {
    fontSize: 14,
    color: '#1E5E2F',
    marginLeft: 2,
  },
  waveformContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  waveform: {
    fontSize: 22,
    color: '#1E5E2F',
    letterSpacing: 1,
  },
  duration: {
    fontSize: 12,
    fontWeight: '800',
    color: '#657766',
  },
  mapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  mapBackground: {
    height: 150,
    backgroundColor: '#E8F5E9', // Light green base for fields
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapGridLineH1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 50,
    height: 1,
    backgroundColor: '#C8E6C9',
  },
  mapGridLineH2: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 100,
    height: 1,
    backgroundColor: '#C8E6C9',
  },
  mapGridLineV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '33%',
    width: 1,
    backgroundColor: '#C8E6C9',
  },
  mapGridLineV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '66%',
    width: 1,
    backgroundColor: '#C8E6C9',
  },
  pinWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapPin: {
    fontSize: 28,
    zIndex: 2,
  },
  pinRadarRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#1E5E2F',
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    zIndex: 1,
  },
  mapMetaContainer: {
    padding: 14,
  },
  mapTitleText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1B3B22',
    marginBottom: 2,
  },
  mapCoordinates: {
    fontSize: 11,
    color: '#657766',
    fontWeight: '700',
  },
  actionRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#E6EFE7',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionBtn: {
    width: '48%',
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  approveBtn: {
    backgroundColor: '#1E5E2F',
  },
  rejectBtn: {
    backgroundColor: '#D32F2F',
  },
  approveBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  rejectBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
