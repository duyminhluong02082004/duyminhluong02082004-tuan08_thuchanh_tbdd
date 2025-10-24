import { View, Text, TextInput, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function AddTaskScreen() {
  const router = useRouter();

  return (
    <View style={styles.outerContainer}>
      <View style={styles.phoneScreen}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>←</Text>
          </Pressable>
          <Text style={styles.headerText}>Hi Twinkle {"\n"}Have a great day ahead</Text>
          <Image
            source={{ uri: 'https://via.placeholder.com/40' }} // Placeholder cho avatar
            style={styles.avatar}
          />
        </View>
        <Text style={styles.title}>ADD YOUR JOB</Text>
        <TextInput
          style={styles.input}
          placeholder="input your job"
          placeholderTextColor="#888"
        />
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>FINISH →</Text>
        </Pressable>
        <Image
          source={{ uri: 'https://via.placeholder.com/200/FFD700/000000?text=Note+with+Pencil' }} // Placeholder cho hình ảnh bút và giấy
          style={styles.image}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
  },
  phoneScreen: {
    width: 375,
    height: 667,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#333',
    padding: 20,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  backText: {
    fontSize: 20,
    color: '#333',
  },
  headerText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#00BCD4',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    elevation: 2,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  image: {
    width: 200,
    height: 200,
    position: 'absolute',
    bottom: 20,
  },
});