import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';

export default function Loader({ message, isError = false, small = false }) {
  if (small) {
    return (
      <View style={styles.smallContainer}>
        <ActivityIndicator size="small" color="#5e60ce" />
        {message && <Text style={styles.smallMessage}>{message}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {!isError && (
        <ActivityIndicator size="large" color="#5e60ce" style={styles.spinner} />
      )}
      <Text style={[styles.message, isError && styles.errorMessage]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  smallContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 10,
  },
  spinner: {
    marginBottom: 16,
  },
  message: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
  },
  smallMessage: {
    fontSize: 14,
    color: '#888',
  },
  errorMessage: {
    color: '#ff6b6b',
  },
});
