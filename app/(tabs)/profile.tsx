import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [userPhoto, setUserPhoto] = useState(null);
  const [avatarPhoto, setAvatarPhoto] = useState(null);
  const [isGeneratingAvatar, setIsGeneratingAvatar] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    school: 'ABC High School',
    grade: '12th Grade',
    subjects: ['Mathematics', 'Physics', 'Chemistry'],
  });

  const stats = [
    { label: 'Tests Completed', value: '156', icon: '📝' },
    { label: 'Average Score', value: '85%', icon: '🎯' },
    { label: 'Study Streak', value: '12 days', icon: '🔥' },
    { label: 'Rank', value: '#23', icon: '🏆' },
  ];

  const achievements = [
    { title: 'First Test', description: 'Completed your first test', icon: '🎉', earned: true },
    { title: 'Perfect Score', description: 'Scored 100% in a test', icon: '💯', earned: true },
    { title: 'Study Streak', description: '7 days continuous study', icon: '🔥', earned: true },
    { title: 'Math Master', description: 'Completed all math topics', icon: '🧮', earned: false },
    { title: 'Speed Demon', description: 'Completed test in record time', icon: '⚡', earned: false },
    { title: 'Consistent Performer', description: '30 days study streak', icon: '📈', earned: false },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Save user info logic here
  };

  const generateAvatar = async (photoUri) => {
    setIsGeneratingAvatar(true);
    // Generate a simple cartoon avatar representation
    setTimeout(() => {
      const avatars = ['👨‍💼', '👩‍💼', '🧑‍🎓', '👨‍🎓', '👩‍🎓', '🧑‍💻', '👨‍💻', '👩‍💻'];
      const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
      setAvatarPhoto(randomAvatar);
      setIsGeneratingAvatar(false);
    }, 1500);
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const photoUri = result.assets[0].uri;
      setUserPhoto(photoUri);
      generateAvatar(photoUri);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <View style={styles.photosSection}>
            <View style={styles.photoContainer}>
              <Text style={styles.photoLabel}>My Photo</Text>
              <TouchableOpacity style={styles.photoPlaceholder} onPress={takePhoto}>
                {userPhoto ? (
                  <Image source={{ uri: userPhoto }} style={styles.photo} />
                ) : (
                  <View style={styles.placeholderContent}>
                    <Text style={styles.cameraIcon}>📷</Text>
                    <Text style={styles.placeholderText}>Take Photo</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
            
            <View style={styles.photoContainer}>
              <Text style={styles.photoLabel}>My Avatar</Text>
              <TouchableOpacity style={styles.photoPlaceholder} onPress={() => userPhoto ? generateAvatar(userPhoto) : Alert.alert('Take Photo First', 'Please take your photo first to generate avatar')}>
                {isGeneratingAvatar ? (
                  <View style={styles.placeholderContent}>
                    <Text style={styles.loadingIcon}>⏳</Text>
                    <Text style={styles.placeholderText}>Generating...</Text>
                  </View>
                ) : avatarPhoto ? (
                  <View style={styles.toonContainer}>
                    <Image source={{ uri: avatarPhoto }} style={styles.avatarImage} />
                    <View style={styles.toonOverlay} />
                  </View>
                ) : (
                  <View style={styles.placeholderContent}>
                    <Text style={styles.avatarIcon}>🤖</Text>
                    <Text style={styles.placeholderText}>Generate Avatar</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.userInfoContainer}>
            {isEditing ? (
              <>
                <TextInput
                  style={styles.editInput}
                  value={userInfo.name}
                  onChangeText={(text) => setUserInfo({...userInfo, name: text})}
                />
                <TextInput
                  style={styles.editInput}
                  value={userInfo.email}
                  onChangeText={(text) => setUserInfo({...userInfo, email: text})}
                />
                <TextInput
                  style={styles.editInput}
                  value={userInfo.phone}
                  onChangeText={(text) => setUserInfo({...userInfo, phone: text})}
                />
              </>
            ) : (
              <>
                <Text style={styles.userName}>{userInfo.name}</Text>
                <Text style={styles.userEmail}>{userInfo.email}</Text>
                <Text style={styles.userPhone}>{userInfo.phone}</Text>
              </>
            )}
          </View>

          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => isEditing ? handleSave() : setIsEditing(true)}
          >
            <Text style={styles.editButtonText}>
              {isEditing ? 'Save' : 'Edit Profile'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Your Stats</Text>
          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.academicInfo}>
          <Text style={styles.sectionTitle}>Academic Info</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>School:</Text>
              <Text style={styles.infoValue}>{userInfo.school}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Grade:</Text>
              <Text style={styles.infoValue}>{userInfo.grade}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Subjects:</Text>
              <Text style={styles.infoValue}>{userInfo.subjects.join(', ')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.achievementsContainer}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            {achievements.map((achievement, index) => (
              <View 
                key={index} 
                style={[
                  styles.achievementCard,
                  !achievement.earned && styles.lockedAchievement
                ]}
              >
                <Text style={[
                  styles.achievementIcon,
                  !achievement.earned && styles.lockedIcon
                ]}>
                  {achievement.earned ? achievement.icon : '🔒'}
                </Text>
                <View style={styles.achievementInfo}>
                  <Text style={[
                    styles.achievementTitle,
                    !achievement.earned && styles.lockedText
                  ]}>
                    {achievement.title}
                  </Text>
                  <Text style={[
                    styles.achievementDescription,
                    !achievement.earned && styles.lockedText
                  ]}>
                    {achievement.description}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.settingsContainer}>
          <TouchableOpacity style={styles.settingButton}>
            <Text style={styles.settingButtonText}>🔔 Notifications</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingButton}>
            <Text style={styles.settingButtonText}>🌙 Dark Mode</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingButton}>
            <Text style={styles.settingButtonText}>📊 Export Data</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.settingButton, styles.logoutButton]}>
            <Text style={[styles.settingButtonText, styles.logoutText]}>🚪 Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
    elevation: 2,
  },
  photosSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    width: '100%',
  },
  photoContainer: {
    alignItems: 'center',
  },
  photoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  photoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderContent: {
    alignItems: 'center',
  },
  cameraIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  avatarIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  loadingIcon: {
    fontSize: 32,
    marginBottom: 5,
  },
  emojiAvatarContainer: {
    width: '100%',
    height: '100%',
    borderRadius: 60,
    backgroundColor: '#f0f8ff',
    borderWidth: 3,
    borderColor: '#ff6b6b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiAvatar: {
    fontSize: 60,
  },
  placeholderText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  photo: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  toonContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  toonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    shadowColor: '#ff6b6b',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 5,
  },
  userInfoContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  userPhone: {
    fontSize: 14,
    color: '#666',
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: 250,
    textAlign: 'center',
  },
  editButton: {
    backgroundColor: '#2196f3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  editButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  statsContainer: {
    margin: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
    elevation: 2,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2196f3',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  academicInfo: {
    margin: 20,
  },
  infoCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
  },
  infoValue: {
    fontSize: 16,
    flex: 1,
    textAlign: 'right',
  },
  achievementsContainer: {
    margin: 20,
  },
  achievementsList: {
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 2,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  lockedAchievement: {
    opacity: 0.5,
  },
  achievementIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  lockedIcon: {
    opacity: 0.3,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  achievementDescription: {
    fontSize: 14,
    color: '#666',
  },
  lockedText: {
    opacity: 0.5,
  },
  settingsContainer: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 2,
  },
  settingButton: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingButtonText: {
    fontSize: 16,
  },
  logoutButton: {
    borderBottomWidth: 0,
  },
  logoutText: {
    color: '#f44336',
  },
});