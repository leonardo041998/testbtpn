import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function EmployeeCard({ index, item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <Text style={styles.index}>{index + 1}.</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.text}>employee age: {item.age}</Text>
      <Text style={styles.text}>employee salary: {item.salary}</Text>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.btn, styles.edit]} onPress={onEdit}>
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.del]} onPress={onDelete}>
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{ backgroundColor:'#e0e0e0', borderRadius:12, padding:16, marginHorizontal:16, marginVertical:10, elevation:2 },
  index:{ color:'#d84315', fontWeight:'700', marginBottom:4 },
  name:{ fontSize:18, fontWeight:'700', color:'#333', marginBottom:6 },
  text:{ color:'#555', marginBottom:2 },
  row:{ flexDirection:'row', gap:12, marginTop:10 },
  btn:{ paddingVertical:8, paddingHorizontal:14, borderRadius:8 },
  edit:{ backgroundColor:'#757575' },
  del: { backgroundColor:'#EB5757' },
  btnText:{ color:'#fff', fontWeight:'700' }
});
