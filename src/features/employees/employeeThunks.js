import { createAsyncThunk } from '@reduxjs/toolkit';
import { DummyAPI } from '../../api/dummyApi';

export const fetchEmployees = createAsyncThunk('employees/fetch', async () => {
  return await DummyAPI.listEmployees();
});

export const addEmployee = createAsyncThunk('employees/add', async (payload) => {
  return await DummyAPI.createEmployee(payload);
});

export const editEmployee = createAsyncThunk('employees/edit', async ({id, payload}) => {
  return await DummyAPI.updateEmployee(id, payload);
});

export const removeEmployee = createAsyncThunk('employees/remove', async (id) => {
  await DummyAPI.deleteEmployee(id);
  return id;
});
