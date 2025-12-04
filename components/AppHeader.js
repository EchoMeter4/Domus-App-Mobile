import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// Reusable header for main app screens (except Profile)
// - For Dashboard: shows greeting/subtitle
// - For others: shows simple title
// - Always shows a profile button on the right that pushes ProfileScreen

export default function AppHeader({
  title,
  subtitle,
  showGreeting = false,
}) {
  const navigation = useNavigation();

  const goToProfile = () => {
    navigation.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {showGreeting ? (
          <>
            <Text style={styles.greeting}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </>
        ) : (
          <Text style={styles.title}>{title}</Text>
        )}
      </View>

      <TouchableOpacity style={styles.profileButton} onPress={goToProfile}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={18} color="#ffffff" />
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // Fixed height and generous padding for consistent look across screens
    height: 80,
    paddingHorizontal: 0,
  },
  left: {
    flex: 1,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  profileButton: {
    marginLeft: 12,
  },
  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
