import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.blue} />
      <View style={styles.white} />
      <View style={styles.red} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row', 
  },
  blue: {
    flex: 1,
    backgroundColor: '#0055A4',
  },
  white: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  red: {
    flex: 1,
    backgroundColor: '#EF4135',
  },
});
 