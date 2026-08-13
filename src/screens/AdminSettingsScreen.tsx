import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface AdminSettingsScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
  onLogout: () => void;
}

interface SettingRowItem {
  id: string;
  icon: string;
  labelKey: string;
}

export const AdminSettingsScreen: React.FC<AdminSettingsScreenProps> = ({
  onNavigate,
  onTabSelect,
  onLogout,
}) => {
  const { t } = useLanguage();

  const settingsItems: SettingRowItem[] = [
    { id: '1', icon: '👥', labelKey: 'managerEmpMgmt' },
    { id: '2', icon: '🔑', labelKey: 'managerRolePermission' },
    { id: '3', icon: '🏡', labelKey: 'managerFarmFields' },
    { id: '4', icon: '🔔', labelKey: 'managerNotificationSettings' },
    { id: '5', icon: '🌐', labelKey: 'managerAppLanguage' },
  ];

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => onNavigate(28)}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('managerAdminSettings')}</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Settings List */}
        <View style={styles.listContainer}>
          {settingsItems.map((item) => (
            <TouchableOpacity key={item.id} activeOpacity={0.8} style={styles.rowItem}>
              <View style={styles.rowLeft}>
                <View style={styles.iconCircle}>
                  <Text style={styles.rowIcon}>{item.icon}</Text>
                </View>
                <Text style={styles.rowLabel}>{t(item.labelKey)}</Text>
              </View>
              <Text style={styles.arrowIcon}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.logoutBtn}
          onPress={onLogout}
        >
          <Text style={styles.logoutBtnText}>{t('managerSignOutBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNavBar activeTab="Profile" onSelectTab={onTabSelect} userRole="manager" />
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
    paddingTop: 16,
    paddingBottom: 80,
  },
  listContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    marginBottom: 28,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7F5',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#F5F7F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  rowIcon: {
    fontSize: 18,
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1B3B22',
  },
  arrowIcon: {
    fontSize: 22,
    color: '#B0BEC5',
    fontWeight: '700',
  },
  logoutBtn: {
    height: 52,
    backgroundColor: '#D32F2F',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D32F2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
    marginBottom: 20,
  },
  logoutBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
