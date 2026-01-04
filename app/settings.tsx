import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from './contexts/ThemeContext';
import { useLanguage } from './contexts/LanguageContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, setTheme, colors } = useTheme();
  const { language, setLanguage, t, isRTL } = useLanguage();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={[styles.backButtonText, { color: colors.primary }]}>
              {isRTL ? '←' : '←'}
            </Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>
            {t('settings')}
          </Text>
          <View style={styles.placeholder} />
        </View>

        {/* Theme Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('darkMode')}
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            {theme === 'dark'
              ? t('darkMode')
              : theme === 'light'
              ? t('lightMode')
              : t('autoMode')}
          </Text>

          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[
                styles.option,
                theme === 'light' && styles.optionActive,
                { borderColor: colors.border },
                theme === 'light' && { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
              ]}
              onPress={() => setTheme('light')}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: theme === 'light' ? colors.primary : colors.text },
                ]}
              >
                {t('lightMode')}
              </Text>
              {theme === 'light' && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.option,
                theme === 'dark' && styles.optionActive,
                { borderColor: colors.border },
                theme === 'dark' && { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
              ]}
              onPress={() => setTheme('dark')}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: theme === 'dark' ? colors.primary : colors.text },
                ]}
              >
                {t('darkMode')}
              </Text>
              {theme === 'dark' && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.option,
                theme === 'auto' && styles.optionActive,
                { borderColor: colors.border },
                theme === 'auto' && { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
              ]}
              onPress={() => setTheme('auto')}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: theme === 'auto' ? colors.primary : colors.text },
                ]}
              >
                {t('autoMode')}
              </Text>
              {theme === 'auto' && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Language Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('language')}
          </Text>
          <Text style={[styles.sectionDescription, { color: colors.textSecondary }]}>
            {language === 'ar' ? t('arabic') : t('english')}
          </Text>

          <View style={styles.optionsContainer}>
            <TouchableOpacity
              style={[
                styles.option,
                language === 'ar' && styles.optionActive,
                { borderColor: colors.border },
                language === 'ar' && { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
              ]}
              onPress={() => setLanguage('ar')}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: language === 'ar' ? colors.primary : colors.text },
                ]}
              >
                {t('arabic')}
              </Text>
              {language === 'ar' && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.option,
                language === 'en' && styles.optionActive,
                { borderColor: colors.border },
                language === 'en' && { borderColor: colors.primary, backgroundColor: colors.primary + '10' },
              ]}
              onPress={() => setLanguage('en')}
            >
              <Text
                style={[
                  styles.optionText,
                  { color: language === 'en' ? colors.primary : colors.text },
                ]}
              >
                {t('english')}
              </Text>
              {language === 'en' && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]} />
              )}
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
    paddingTop: 10,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 24,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  section: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 20,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
  },
  optionActive: {
    borderWidth: 2,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});

