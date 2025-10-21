import { createSlice } from '@reduxjs/toolkit';
import { fetchEmployees, addEmployee, editEmployee, removeEmployee } from './employeeThunks';

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const slice = createSlice({
  name: 'employees',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchEmployees.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchEmployees.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchEmployees.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      // add
      .addCase(addEmployee.pending, (s)=>{ s.loading = true; s.error = null; })
      .addCase(addEmployee.fulfilled, (s, a)=>{ s.loading = false; s.items.unshift(a.payload); })
      .addCase(addEmployee.rejected, (s, a)=>{ s.loading = false; s.error = a.error.message; })

      // edit
      .addCase(editEmployee.pending, (s)=>{ s.loading = true; s.error = null; })
      .addCase(editEmployee.fulfilled, (s, a)=>{
        s.loading = false;
        const idx = s.items.findIndex(e => e.id === a.payload.id);
        if (idx !== -1) s.items[idx] = a.payload;
      })
      .addCase(editEmployee.rejected, (s, a)=>{ s.loading = false; s.error = a.error.message; })

      // remove
      .addCase(removeEmployee.pending, (s)=>{ s.loading = true; s.error = null; })
      .addCase(removeEmployee.fulfilled, (s, a)=>{
        s.loading = false;
        s.items = s.items.filter(e => e.id !== a.payload);
      })
      .addCase(removeEmployee.rejected, (s, a)=>{ s.loading = false; s.error = a.error.message; });
  },
});

export default slice.reducer;
