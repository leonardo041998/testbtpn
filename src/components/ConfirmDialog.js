import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ConfirmDialog({ visible, message, onCancel, onConfirm }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{message}</Text>
          <Text style={styles.body}>
            If you are sure to delete this employee then click
            <Text style={{ fontWeight: '700' }}> Agree </Text>
            button or if you are not willing to delete just click
            <Text style={{ fontWeight: '700' }}> Disagree.</Text>
          </Text>
          <View style={styles.row}>
            <TouchableOpacity onPress={onConfirm} style={[styles.btn, styles.primary]}>
              <Text style={styles.btnText}>Agree</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onCancel} style={[styles.btn, styles.secondary]}>
              <Text style={[styles.btnText, { color: '#2196F3' }]}>Disagree</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
  },
  title: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 8 },
  body: { fontSize: 14, color: '#555', marginBottom: 16, lineHeight: 20 },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  btn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  primary: { backgroundColor: '#EB5757' },
  secondary: {},
  btnText: { color: '#fff', fontWeight: '600' },
});
