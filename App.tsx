import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Modal, StyleSheet, Text, View, Pressable } from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <Pressable onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Show modal message</Text>
      </Pressable>

      <Modal
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => {
        setModalVisible(false);
        }}
      >
        <View style={styles.modalView}>
        <Text style={styles.modalText}>This is modal message</Text>
          
        <Pressable onPress={() => setModalVisible(false)}>
        <Text style={styles.closeText}>Close</Text>
        </Pressable>
        </View>
        </Modal>
        </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: 'blue',
  },
  modalView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  modalText: {
    marginBottom: 20,
    fontSize: 18,
  },
  closeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'red',
  },
});