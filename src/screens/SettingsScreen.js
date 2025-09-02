import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useTranslation } from "react-i18next";
import { changeLanguage } from "../i18n";

const SettingsScreen = () => {
  const { t } = useTranslation();

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
  };

  return (
    <View style={styles.container}>
      <Text>Settings Screen</Text>
      <Button title={t('english')} onPress={() => { handleLanguageChange('en') }} />
      <Button title={t('ukrainian')} onPress={() => { handleLanguageChange('uk') }} />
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
