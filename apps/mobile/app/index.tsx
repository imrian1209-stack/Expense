import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expense AI Companion</Text>
      <Text style={styles.subtitle}>Smart expense tracking made easy</Text>
      
      <TouchableOpacity 
        style={styles.scanButton}
        onPress={() => router.push('/receipt')}
      >
        <Text style={styles.scanEmoji}>📷</Text>
        <Text style={styles.scanText}>Scan Receipt</Text>
      </TouchableOpacity>

      <View style={styles.features}>
        <View style={styles.feature}>
          <Text style={styles.featureEmoji}>🤖</Text>
          <Text style={styles.featureText}>AI-powered OCR</Text>
        </View>
        <View style={styles.feature}>
          <Text style={styles.featureEmoji}>📊</Text>
          <Text style={styles.featureText}>Auto categorization</Text>
        </View>
        <View style={styles.feature}>
          <Text style={styles.featureEmoji}>💰</Text>
          <Text style={styles.featureText}>Track expenses</Text>
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 48,
  },
  scanButton: {
    backgroundColor: '#A8D8EA',
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 32,
  },
  scanEmoji: {
    fontSize: 24,
  },
  scanText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  features: {
    flexDirection: 'row',
    gap: 16,
  },
  feature: {
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    width: 100,
  },
  featureEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});
