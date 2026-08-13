import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Modal,
  FlatList,
} from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';

interface AddObservationScreenProps {
  onNext: () => void;
  onBack: () => void;
}

export const AddObservationScreen: React.FC<AddObservationScreenProps> = ({ onNext, onBack }) => {
  const { t } = useLanguage();
  
  // Form state
  const [crop, setCrop] = useState<string>('cropPea');
  const [zone, setZone] = useState<string>('zoneNorth');
  const [issue, setIssue] = useState<string>('issuePest');
  const [severity, setSeverity] = useState<string>('severityMedium');
  const [comments, setComments] = useState<string>(t('commentsPlaceholder'));

  // Modal selector state
  const [activeSelectType, setActiveSelectType] = useState<'crop' | 'zone' | 'issue' | 'severity' | null>(null);

  const selectOptions = {
    crop: [
      { key: 'cropPea', label: t('cropPea') },
      { key: 'cropPaddy', label: t('cropPaddy') },
      { key: 'cropWheat', label: t('cropWheat') },
    ],
    zone: [
      { key: 'zoneNorth', label: t('zoneNorth') },
      { key: 'zoneWest', label: t('zoneWest') },
    ],
    issue: [
      { key: 'issuePest', label: t('issuePest') },
      { key: 'issueDisease', label: t('issueDisease') },
    ],
    severity: [
      { key: 'severityHigh', label: t('severityHigh') },
      { key: 'severityMedium', label: t('severityMedium') },
      { key: 'severityLow', label: t('severityLow') },
    ],
  };

  const getActiveLabel = (type: 'crop' | 'zone' | 'issue' | 'severity') => {
    const val = type === 'crop' ? crop : type === 'zone' ? zone : type === 'issue' ? issue : severity;
    const option = selectOptions[type].find(o => o.key === val);
    return option ? option.label : '';
  };

  const handleSelectOption = (key: string) => {
    if (activeSelectType === 'crop') setCrop(key);
    if (activeSelectType === 'zone') setZone(key);
    if (activeSelectType === 'issue') setIssue(key);
    if (activeSelectType === 'severity') setSeverity(key);
    setActiveSelectType(null);
  };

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
        <Text style={styles.pageTitle}>{t('addObservationTitle')}</Text>

        <View style={styles.formCard}>
          {/* Crop Selector */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('cropLabel')}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selector}
              onPress={() => setActiveSelectType('crop')}
            >
              <Text style={styles.selectorText}>{getActiveLabel('crop')}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Zone Selector */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('zoneLabel')}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selector}
              onPress={() => setActiveSelectType('zone')}
            >
              <Text style={styles.selectorText}>{getActiveLabel('zone')}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Issue Type Selector */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('issueTypeLabel')}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selector}
              onPress={() => setActiveSelectType('issue')}
            >
              <Text style={styles.selectorText}>{getActiveLabel('issue')}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Severity Selector */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('severityLabel')}</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.selector}
              onPress={() => setActiveSelectType('severity')}
            >
              <Text style={styles.selectorText}>{getActiveLabel('severity')}</Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

          {/* Comments Text Input */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>{t('commentsLabel')}</Text>
            <TextInput
              style={styles.textArea}
              multiline={true}
              numberOfLines={4}
              value={comments}
              onChangeText={setComments}
              placeholder={t('commentsPlaceholder')}
              placeholderTextColor="#8E9E90"
            />
          </View>
        </View>

        {/* Submit Save Button */}
        <TouchableOpacity activeOpacity={0.85} style={styles.saveBtn} onPress={onNext}>
          <Text style={styles.saveBtnText}>{t('saveBtnLabel')}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal Selection Dialog */}
      <Modal visible={activeSelectType !== null} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {activeSelectType ? t(`${activeSelectType}Label`) : ''}
            </Text>
            <FlatList
              data={activeSelectType ? selectOptions[activeSelectType] : []}
              keyExtractor={(item) => item.key}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => handleSelectOption(item.key)}
                >
                  <Text style={styles.modalOptionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setActiveSelectType(null)}
            >
              <Text style={styles.closeBtnText}>{t('cancel')}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#1B3B22',
    textAlign: 'center',
    marginBottom: 20,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '800',
    color: '#657766',
    marginBottom: 8,
  },
  selector: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C8E6C9',
    backgroundColor: '#F9FBF9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  selectorText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B3B22',
  },
  dropdownArrow: {
    fontSize: 10,
    color: '#657766',
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#C8E6C9',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#1B3B22',
    fontWeight: '600',
    backgroundColor: '#F9FBF9',
    textAlignVertical: 'top',
    height: 100,
  },
  saveBtn: {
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
  saveBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#1E5E2F',
    textAlign: 'center',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  modalOption: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E6EFE7',
    alignItems: 'center',
  },
  modalOptionText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B3B22',
  },
  closeBtn: {
    marginTop: 16,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFEBEE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#D32F2F',
  },
});
