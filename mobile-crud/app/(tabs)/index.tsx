import React, { useEffect, useState } from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  Alert, 
  ActivityIndicator, 
  Keyboard 
} from 'react-native';

// 
const API_URL = 'https://expert-journey-jjq59jgg67x9f5wr6-3000.app.github.dev/produtos';

type Produto = {
  id: string;
  nome: string;
  preco: string;
};

export default function App() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Estados do formulário
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [editandoId, setEditandoId] = useState<string | null>(null);

  // --- 1. READ (Buscar dados) ---
  async function carregarProdutos() {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      
      // Verificação extra de erro (caso o link esteja errado ou privado)
      if (!response.ok) {
        throw new Error(`Erro no servidor: ${response.status}`);
      }

      const data = await response.json();
      setProdutos(data);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível conectar. Verifique se a PORTA 3000 está PÚBLICA no Codespaces.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  // --- 2. CREATE & 3. UPDATE (Salvar) ---
  async function salvarProduto() {
    if (!nome.trim() || !preco.trim()) {
      return Alert.alert("Atenção", "Preencha todos os campos");
    }

    const metodo = editandoId ? 'PUT' : 'POST';
    const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;

    try {
      const response = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, preco })
      });

      if (!response.ok) throw new Error("Falha ao salvar");
      
      limparFormulario();
      carregarProdutos(); // Atualiza a lista
      Keyboard.dismiss();
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar. Verifique o Backend.");
    }
  }

  // --- 4. DELETE (Apagar) ---
  function confirmarExclusao(id: string) {
    Alert.alert("Excluir", "Tem certeza que deseja apagar?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Sim, excluir", 
        style: "destructive", 
        onPress: async () => {
          try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            carregarProdutos();
          } catch (error) {
            Alert.alert("Erro", "Falha ao excluir.");
          }
        }
      }
    ]);
  }

  // Prepara o formulário para edição
  function editarItem(item: Produto) {
    setNome(item.nome);
    setPreco(item.preco);
    setEditandoId(item.id);
  }

  function limparFormulario() {
    setNome('');
    setPreco('');
    setEditandoId(null);
  }

  const renderItem = ({ item }: { item: Produto }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.produtoNome}>{item.nome}</Text>
        <Text style={styles.produtoPreco}>R$ {item.preco}</Text>
      </View>
      <View style={styles.botoesContainer}>
        <TouchableOpacity onPress={() => editarItem(item)} style={styles.btnEditar}>
          <Text style={styles.btnTexto}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => confirmarExclusao(item.id)} style={styles.btnExcluir}>
          <Text style={styles.btnTexto}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Estoque Codespaces ☁️</Text>

      <View style={styles.form}>
        <Text style={styles.subtitulo}>{editandoId ? 'Editando Produto' : 'Novo Produto'}</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Nome do Produto" 
          value={nome} 
          onChangeText={setNome} 
        />
        <TextInput 
          style={styles.input} 
          placeholder="Preço (ex: 50.00)" 
          value={preco} 
          onChangeText={setPreco} 
          keyboardType="numeric" 
        />
        
        <View style={styles.row}>
          <TouchableOpacity style={styles.btnSalvar} onPress={salvarProduto}>
            <Text style={styles.btnSalvarTexto}>{editandoId ? 'Atualizar' : 'Cadastrar'}</Text>
          </TouchableOpacity>
          {editandoId && (
            <TouchableOpacity style={styles.btnCancelar} onPress={limparFormulario}>
              <Text style={styles.btnSalvarTexto}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{marginTop: 20}} />
      ) : (
        <FlatList 
          data={produtos}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhum produto cadastrado.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7', paddingTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  form: { backgroundColor: '#FFF', padding: 15, margin: 15, borderRadius: 10, elevation: 3 },
  subtitulo: { fontSize: 16, fontWeight: '600', marginBottom: 10, color: '#555' },
  input: { borderWidth: 1, borderColor: '#DDD', borderRadius: 8, padding: 10, marginBottom: 10 },
  row: { flexDirection: 'row', gap: 10 },
  btnSalvar: { flex: 1, backgroundColor: '#007AFF', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnCancelar: { flex: 1, backgroundColor: '#FF3B30', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnSalvarTexto: { color: '#FFF', fontWeight: 'bold' },
  lista: { paddingHorizontal: 15 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 1 },
  produtoNome: { fontSize: 16, fontWeight: 'bold' },
  produtoPreco: { color: '#009900', marginTop: 4 },
  botoesContainer: { flexDirection: 'row', gap: 10 },
  btnEditar: { backgroundColor: '#FFCC00', padding: 8, borderRadius: 5 },
  btnExcluir: { backgroundColor: '#FF3B30', padding: 8, borderRadius: 5 },
  btnTexto: { fontSize: 16 },
  vazio: { textAlign: 'center', marginTop: 20, color: '#999' }
});