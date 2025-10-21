import reducer from '../src/features/employees/employeeSlice';
import { fetchEmployees, addEmployee, editEmployee, removeEmployee } from '../src/features/employees/employeeThunks';

describe('employees reducer', () => {
  it('should handle initial state', () => {
    const state = reducer(undefined, { type: '@@INIT' });
    expect(state.items).toEqual([]);
    expect(state.loading).toBe(false);
  });

  it('should add employee on fulfilled', () => {
    const state = reducer(undefined, { type: addEmployee.fulfilled.type, payload: { id:1, name:'A', salary:'100', age:'20' } });
    expect(state.items[0].name).toBe('A');
  });

  it('should edit employee on fulfilled', () => {
    const start = { items: [{id:1,name:'A',salary:'1',age:'20'}], loading:false, error:null };
    const state = reducer(start, { type: editEmployee.fulfilled.type, payload: { id:1, name:'B', salary:'2', age:'21' } });
    expect(state.items[0].name).toBe('B');
  });

  it('should remove employee on fulfilled', () => {
    const start = { items: [{id:1,name:'A',salary:'1',age:'20'}], loading:false, error:null };
    const state = reducer(start, { type: removeEmployee.fulfilled.type, payload: 1 });
    expect(state.items).toHaveLength(0);
  });
});
