import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { validateEmployee } from '../utils/validation';

export default function EmployeeFormModal({ visible, initialValues, mode = 'add', onClose, onSubmit }) {
  const [form, setForm] = useState({ name: '', salary: '', age: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (visible) {
      setForm(initialValues || { name: '', salary: '', age: '' });
      setErrors({});
    }
  }, [visible, initialValues]);

  const submit = () => {
    const result = validateEmployee(form);
    setErrors(result.errors);
    if (result.valid) onSubmit(form);
  };

  return (
    <Modal visible={visible} animationType="slide">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={styles.container}>
          <Text style={styles.title}>{mode === 'add' ? 'Add New Employee' : 'Update Employee'}</Text>
          <TextInput placeholder="Full Name" value={form.name}
            onChangeText={(t) => setForm({ ...form, name: t })} style={[styles.input, errors.name && styles.errBorder]} />
          {errors.name && <Text style={styles.errText}>{errors.name}</Text>}

          <TextInput placeholder="salary" keyboardType="numeric" value={form.salary}
            onChangeText={(t) => setForm({ ...form, salary: t })} style={[styles.input, errors.salary && styles.errBorder]} />
          {errors.salary && <Text style={styles.errText}>{errors.salary}</Text>}

          <TextInput placeholder="Age" keyboardType="numeric" value={form.age}
            onChangeText={(t) => setForm({ ...form, age: t })} style={[styles.input, errors.age && styles.errBorder]} />
          {errors.age && <Text style={styles.errText}>{errors.age}</Text>}

          <View style={styles.row}>
            <TouchableOpacity onPress={submit} style={[styles.btn, styles.primary]}>
              <Text style={styles.btnText}>{mode === 'add' ? 'Submit' : 'Update'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={[styles.btn, styles.cancel]}>
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 8 },
  row: { flexDirection: 'row', gap: 12, marginTop: 12 },
  btn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#757575' },
  primary: { backgroundColor: '#757575' },
  cancel: { backgroundColor: '#EB5757' },
  btnText: { color: '#fff', fontWeight: '700' },
  errText: { color: '#d32f2f', marginBottom: 6 },
  errBorder: { borderColor: '#d32f2f' }
});
