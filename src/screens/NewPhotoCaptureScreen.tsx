import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';

interface NewPhotoCaptureScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const NewPhotoCaptureScreen: React.FC<NewPhotoCaptureScreenProps> = ({ onNext, onBack }) => {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity activeOpacity={0.7} onPress={onBack}>
            <BackArrowIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('newPhotoCaptureLabel')}</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={onBack}>
            <Text style={styles.headerIcon}>🔄</Text>
          </TouchableOpacity>
        </View>

        {/* Viewfinder Preview */}
        <View style={styles.viewfinderContainer}>
          {/* Green field simulation background */}
          <View style={styles.viewfinderBackground}>
            <Text style={styles.scoutingText}>Scouting Crop Field</Text>
            {/* Center target circle */}
            <View style={styles.targetReticle} />
          </View>
        </View>

        {/* Captured Thumbnails Row */}
        <View style={styles.thumbnailsContainer}>
          {/* Thumb 1 (Checked) */}
          <View style={styles.thumbnailWrapper}>
            <View style={styles.thumbnailPlaceholder}>
              <Text style={styles.thumbEmoji}>🌱</Text>
            </View>
            <View style={styles.badgeSuccess}>
              <Text style={styles.badgeIcon}>✓</Text>
            </View>
          </View>

          {/* Thumb 2 (Warning) */}
          <View style={styles.thumbnailWrapper}>
            <View style={styles.thumbnailPlaceholder}>
              <Text style={styles.thumbEmoji}>🍂</Text>
            </View>
            <View style={styles.badgeWarning}>
              <Text style={styles.badgeIcon}>!</Text>
            </View>
          </View>

          {/* Thumb 3 (Error) */}
          <View style={styles.thumbnailWrapper}>
            <View style={styles.thumbnailPlaceholder}>
              <Text style={styles.thumbEmoji}>🐛</Text>
            </View>
            <View style={styles.badgeDanger}>
              <Text style={styles.badgeIcon}>×</Text>
            </View>
          </View>
        </View>

        {/* Camera Tools and Shutter Bar */}
        <View style={styles.shutterBar}>
          {/* Gallery Button */}
          <TouchableOpacity activeOpacity={0.7} style={styles.toolBtn}>
            <Text style={styles.toolEmoji}>🖼️</Text>
            <Text style={styles.toolLabel}>{t('gallery')}</Text>
          </TouchableOpacity>

          {/* Main Shutter Button */}
          <TouchableOpacity activeOpacity={0.85} style={styles.shutterOuterCircle} onPress={onNext}>
            <View style={styles.shutterInnerCircle} />
          </TouchableOpacity>

          {/* Flash Button */}
          <TouchableOpacity activeOpacity={0.7} style={styles.toolBtn}>
            <Text style={styles.toolEmoji}>⚡</Text>
            <Text style={styles.toolLabel}>{t('flash')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#111111', // Dark background for camera interface
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  headerIcon: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  viewfinderContainer: {
    flex: 1,
    marginVertical: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#333333',
    overflow: 'hidden',
    backgroundColor: '#002E15',
  },
  viewfinderBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  scoutingText: {
    position: 'absolute',
    top: 20,
    fontSize: 12,
    color: '#E8F5E9',
    fontWeight: '800',
    backgroundColor: 'rgba(30, 94, 47, 0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    letterSpacing: 0.6,
  },
  targetReticle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  thumbnailWrapper: {
    width: 64,
    height: 64,
    marginHorizontal: 10,
    position: 'relative',
  },
  thumbnailPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2E2E2E',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#444444',
  },
  thumbEmoji: {
    fontSize: 28,
  },
  badgeSuccess: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#111111',
  },
  badgeWarning: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFC107',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#111111',
  },
  badgeDanger: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F44336',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#111111',
  },
  badgeIcon: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  shutterBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
  },
  toolBtn: {
    alignItems: 'center',
  },
  toolEmoji: {
    fontSize: 22,
  },
  toolLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#8E9E90',
    marginTop: 4,
  },
  shutterOuterCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111111',
  },
  shutterInnerCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },
});
