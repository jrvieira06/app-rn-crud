import { StyleSheet, Text, View, Linking, TouchableOpacity, ScrollView } from 'react-native';

export default function ExploreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sobre o App 📱</Text>
      
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>O que é?</Text>
        <Text style={styles.text}>
          Este aplicativo é um Gerenciador de Estoque desenvolvido como atividade acadêmica.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Tecnologias 🛠️</Text>
        <Text style={styles.text}>• React Native (Expo)</Text>
        <Text style={styles.text}>• Node.js (Backend)</Text>
        <Text style={styles.text}>• API RESTful</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Desenvolvedor 👨‍💻</Text>
        <Text style={styles.text}>Criado por: João Ricardo Vieira de Vasconcelos</Text>
        
        <TouchableOpacity 
          style={styles.button}
          onPress={() => Linking.openURL('https://github.com/jrvieira06')}
        >
          <Text style={styles.buttonText}>Ver meu GitHub</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>Versão 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F2F2F7',
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 5,
  },
  button: {
    marginTop: 15,
    backgroundColor: '#333',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    marginBottom: 20,
  }
});