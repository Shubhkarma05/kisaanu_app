import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { BackArrowIcon } from '../components/Icons';
import { BottomNavBar, TabKey } from '../components/BottomNavBar';

interface TaskManagementScreenProps {
  onNavigate: (screenId: number) => void;
  onTabSelect: (tab: TabKey) => void;
}

type FilterType = 'all' | 'active' | 'completed';

interface TaskItem {
  id: string;
  name: string;
  nameKey: string;
  zone: string;
  zoneKey: string;
  labour: string;
  time: string;
  status: 'pending' | 'active' | 'completed';
  statusLabelKey: string;
}

export const TaskManagementScreen: React.FC<TaskManagementScreenProps> = ({
  onNavigate,
  onTabSelect,
}) => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const tasks: TaskItem[] = [
    {
      id: '1',
      name: 'सिंचाई (Irrigation)',
      nameKey: 'taskNameIrrigation',
      zone: 'उत्तर भाग',
      zoneKey: 'zoneNorth',
      labour: 'सुरेश (Suresh)',
      time: '25 Jun 08:00 AM',
      status: 'pending',
      statusLabelKey: 'pendingTasksLabel',
    },
    {
      id: '2',
      name: 'खरपतवार नियंत्रण (Weed Control)',
      nameKey: 'weedControlLabel', // We can fallback to raw text or add key
      zone: 'पश्चिम भाग',
      zoneKey: 'zoneWest',
      labour: 'गोपाल (Gopal)',
      time: '25 Jun 11:00 AM',
      status: 'active',
      statusLabelKey: 'activeTab',
    },
    {
      id: '3',
      name: 'खाद डालना (Fertilizing)',
      nameKey: 'fertilizingLabel',
      zone: 'दक्षिण भाग',
      zoneKey: 'zoneSouth', // or fallback
      labour: 'शंभू (Shambhu)',
      time: '26 Jun 02:00 PM',
      status: 'pending',
      statusLabelKey: 'pendingTasksLabel',
    },
  ];

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'active') return task.status === 'active' || task.status === 'pending';
    return task.status === 'completed';
  });

  return (
    <SafeAreaView style={styles.safeContainer}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity activeOpacity={0.7} onPress={() => onNavigate(28)}>
          <BackArrowIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('managerTaskMgmt')}</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Tabs / Filters */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, activeFilter === 'all' && styles.tabButtonActive]}
          onPress={() => setActiveFilter('all')}
        >
          <Text style={[styles.tabButtonText, activeFilter === 'all' && styles.tabButtonTextActive]}>
            {t('managerAllTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, activeFilter === 'active' && styles.tabButtonActive]}
          onPress={() => setActiveFilter('active')}
        >
          <Text style={[styles.tabButtonText, activeFilter === 'active' && styles.tabButtonTextActive]}>
            {t('managerActiveTab')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.tabButton, activeFilter === 'completed' && styles.tabButtonActive]}
          onPress={() => setActiveFilter('completed')}
        >
          <Text style={[styles.tabButtonText, activeFilter === 'completed' && styles.tabButtonTextActive]}>
            {t('managerCompletedTab')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Task List */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {filteredTasks.map((task) => (
          <TouchableOpacity
            key={task.id}
            activeOpacity={0.85}
            style={styles.taskCard}
            onPress={() => {
              if (task.id === '1') {
                onNavigate(30); // Route to Task Details & Review Screen
              }
            }}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.taskName}>{task.name}</Text>
              <View
                style={[
                  styles.statusBadge,
                  task.status === 'active'
                    ? styles.badgeActive
                    : styles.badgePending,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    task.status === 'active'
                      ? styles.textActive
                      : styles.textPending,
                  ]}
                >
                  {task.status === 'active' ? t('managerActiveTab') : t('managerPending')}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Zone:</Text>
              <Text style={styles.infoValue}>{task.zone}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Labour:</Text>
              <Text style={styles.infoValue}>{task.labour}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Time:</Text>
              <Text style={styles.infoValue}>{task.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Bottom Floating/Stretched Button */}
      <View style={styles.btnContainer}>
        <TouchableOpacity activeOpacity={0.85} style={styles.addTaskBtn}>
          <Text style={styles.addTaskBtnText}>{t('managerAddTaskBtn')}</Text>
        </TouchableOpacity>
      </View>

      <BottomNavBar activeTab="Tasks" onSelectTab={onTabSelect} userRole="manager" />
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 6,
    borderRadius: 14,
    marginHorizontal: 16,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: '#E6EFE7',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabButtonActive: {
    backgroundColor: '#E8F5E9',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#657766',
  },
  tabButtonTextActive: {
    color: '#1E5E2F',
    fontWeight: '900',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E6EFE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F7F5',
    paddingBottom: 8,
  },
  taskName: {
    fontSize: 15,
    fontWeight: '900',
    color: '#1B3B22',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeActive: {
    backgroundColor: '#E8F5E9',
  },
  badgePending: {
    backgroundColor: '#FFF3E0',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  textActive: {
    color: '#2E7D32',
  },
  textPending: {
    color: '#EF6C00',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  infoLabel: {
    width: 65,
    fontSize: 12,
    color: '#657766',
    fontWeight: '700',
  },
  infoValue: {
    flex: 1,
    fontSize: 12,
    color: '#1B3B22',
    fontWeight: '700',
  },
  btnContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    position: 'absolute',
    bottom: 64, // Floating above the tab bar
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  addTaskBtn: {
    height: 50,
    backgroundColor: '#1E5E2F',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1E5E2F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  addTaskBtnText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
