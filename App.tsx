import React, { useEffect, useState } from 'react';
    import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert, ActivityIndicator, Keyboard } from 'react-native';
    
    const API_URL = 'https://expert-journey-jjq59jgg67x9f5wr6-3000.app.github.dev';

    export default function App() {
      const [produtos, setProdutos] = useState([]);
      const [loading, setLoading] = useState(false);
      const [nome, setNome] = useState('');
      const [preco, setPreco] = useState('');
      const [editandoId, setEditandoId] = useState(null);

      async function carregar() {
        setLoading(true);
        try {
          const res = await fetch(API_URL);
          const data = await res.json();
          setProdutos(data);
        } catch (error) {
          Alert.alert("Erro", "Falha ao buscar dados. Verifique o link do backend.");
          console.error(error);
        } finally { setLoading(false); }
      }

      useEffect(() => { carregar(); }, []);

      async function salvar() {
        if (!nome || !preco) return;
        const method = editandoId ? 'PUT' : 'POST';
        const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;

        try {
          await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome, preco })
          });
          limpar();
          carregar();
          Keyboard.dismiss();
        } catch (error) { Alert.alert("Erro", "Falha ao salvar"); }
      }

      async function deletar(id: string | number) {
        try {
          await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
          carregar();
        } catch (error) { Alert.alert("Erro", "Falha ao deletar"); }
      }

      function editar(item: any) {
        setNome(item.nome);
        setPreco(item.preco);
        setEditandoId(item.id);
      }

      function limpar() {
        setNome(''); setPreco(''); setEditandoId(null);
      }

      return (
        <SafeAreaView style={styles.container}>
          <Text style={styles.titulo}>Estoque Codespaces ☁️</Text>
          
          <View style={styles.form}>
            <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
            <TextInput style={styles.input} placeholder="Preço" value={preco} onChangeText={setPreco} keyboardType="numeric" />
            <TouchableOpacity style={styles.btn} onPress={salvar}>
              <Text style={styles.btnTxt}>{editandoId ? 'Atualizar' : 'Cadastrar'}</Text>
            </TouchableOpacity>
            {editandoId && (
              <TouchableOpacity style={[styles.btn, {backgroundColor:'#ff4444', marginTop:5}]} onPress={limpar}>
                <Text style={styles.btnTxt}>Cancelar</Text>
              </TouchableOpacity>
            )}
          </View>

          {loading ? <ActivityIndicator color="blue" /> : (
            <FlatList
              data={produtos}
              keyExtractor={(item: any) => String(item.id)}
              renderItem={({ item }: { item: any }) => (
                <View style={styles.card}>
                  <View>
                    <Text style={styles.itemNome}>{item.nome}</Text>
                    <Text>R$ {item.preco}</Text>
                  </View>
                  <View style={styles.actions}>
                    <TouchableOpacity onPress={() => editar(item)}><Text>✏️</Text></TouchableOpacity>
                    <TouchableOpacity onPress={() => deletar(item.id)}><Text>🗑️</Text></TouchableOpacity>
                  </View>
                </View>
              )}
            />
          )}
        </SafeAreaView>
      );
    }

    const styles = StyleSheet.create({
      container: { flex: 1, backgroundColor: '#f0f0f0', padding: 20 },
      titulo: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
      form: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 20 },
      input: { borderBottomWidth: 1, borderColor: '#ddd', marginBottom: 10, padding: 5 },
      btn: { backgroundColor: '#007bff', padding: 10, borderRadius: 5, alignItems: 'center' },
      btnTxt: { color: '#fff', fontWeight: 'bold' },
      card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
      itemNome: { fontWeight: 'bold', fontSize: 16 },
      actions: { flexDirection: 'row', gap: 15 }
    });