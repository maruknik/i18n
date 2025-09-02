import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useTranslation } from "react-i18next";
import { changeLanguage } from "../i18n";
import { useTheme } from "../theme/ThemeContext";

const SettingsScreen = () => {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={{ color: theme.colors.text }}>{t('settings')}</Text>
      <Button title={t('english')} onPress={() => { handleLanguageChange('en') }} />
      <Button title={t('ukrainian')} onPress={() => { handleLanguageChange('uk') }} />
      <Button title={t('toggle_theme')} onPress={toggleTheme} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SettingsScreen;
