import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmployees, addEmployee, editEmployee, removeEmployee } from '../features/employees/employeeThunks';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeFormModal from '../components/EmployeeFormModal';
import ConfirmDialog from '../components/ConfirmDialog';

export default function EmployeeListScreen() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(s => s.employees);
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('add');
  const [editingItem, setEditingItem] = useState(null);
  const [confirm, setConfirm] = useState({ visible: false, item: null });

  useEffect(() => { dispatch(fetchEmployees()); }, [dispatch]);

  const onAdd = () => { setFormMode('add'); setEditingItem(null); setShowForm(true); };
  const onEdit = (item) => { setFormMode('edit'); setEditingItem(item); setShowForm(true); };

  const submitForm = (form) => {
    if (formMode === 'add') dispatch(addEmployee(form));
    else dispatch(editEmployee({ id: editingItem.id, payload: form }));
    setShowForm(false);
  };

  const askDelete = (item) => setConfirm({ visible: true, item });
  const doDelete = () => {
    if (confirm.item) dispatch(removeEmployee(confirm.item.id));
    setConfirm({ visible: false, item: null });
  };

  const header = (
    <View style={{ paddingHorizontal: 16 }}>
      <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
        <Text style={styles.addText}>Add employee</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Employee Lists:</Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      {loading && items.length === 0 && <ActivityIndicator style={{ marginTop: 16 }} />}
      {error && <Text style={{ color: '#d32f2f', textAlign: 'center', marginTop: 8 }}>{error}</Text>}
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        ListHeaderComponent={header}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => dispatch(fetchEmployees())} />}
        renderItem={({ item, index }) => (
          <EmployeeCard
            index={index}
            item={item}
            onEdit={() => onEdit(item)}
            onDelete={() => askDelete(item)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
      />

      <EmployeeFormModal
        visible={showForm}
        mode={formMode === 'add' ? 'add' : 'edit'}
        initialValues={editingItem || undefined}
        onClose={() => setShowForm(false)}
        onSubmit={submitForm}
      />

      <ConfirmDialog
        visible={confirm.visible}
        message={confirm.item ? `would you like to delete employee name (${confirm.item.name})?` : ''}
        onCancel={() => setConfirm({ visible: false, item: null })}
        onConfirm={doDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  addBtn: { alignSelf: 'flex-start', backgroundColor: '#757575', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10, marginTop: 16, marginBottom: 8 },
  addText: { color: '#fff', fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '800', color: '#424242', marginTop: 8 }
});
