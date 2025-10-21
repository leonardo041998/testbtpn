const BASE = 'https://dummy.restapiexample.com/api/v1';

async function api(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const text = await res.text();
  if (!text.startsWith('{') && !text.startsWith('[')) {
    throw new Error('Too many requests. Please try again in a few minutes.');
  }

  const json = JSON.parse(text);

  if (!res.ok) {
    throw new Error(json?.message || 'Request failed');
  }

  return json;
}

export const DummyAPI = {
  async listEmployees() {
    const json = await api('/employees');
    const list = json?.data || [];
    return list.map((e) => ({
      id: Number(e.id),
      name: e.employee_name,
      salary: String(e.employee_salary),
      age: String(e.employee_age),
    }));
  },
  async createEmployee(payload) {
    const json = await api('/create', {
      method: 'POST', body: JSON.stringify({
        name: payload.name, salary: payload.salary, age: payload.age
      })
    });
    const d = json?.data || payload;
    return {
      id: Number(d.id ?? Math.floor(Math.random() * 1e6)),
      name: d.name ?? payload.name,
      salary: String(d.salary ?? payload.salary),
      age: String(d.age ?? payload.age),
    };
  },
  async updateEmployee(id, payload) {
    const json = await api(`/update/${id}`, {
      method: 'PUT', body: JSON.stringify({
        name: payload.name, salary: payload.salary, age: payload.age
      })
    });
    const d = json?.data || payload;
    return {
      id: Number(id),
      name: d.name ?? payload.name,
      salary: String(d.salary ?? payload.salary),
      age: String(d.age ?? payload.age),
    };
  },
  async deleteEmployee(id) {
    await api(`/delete/${id}`, { method: 'DELETE' });
    return id;
  }
};
