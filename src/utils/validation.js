export function validateEmployee({ name, salary, age }) {
  const errors = {};
  if (!name || name.trim().length < 3) errors.name = 'Name must be at least 3 characters.';
  if (!salary || isNaN(Number(salary)) || Number(salary) <= 0) errors.salary = 'Salary must be a positive number.';
  if (!age || isNaN(Number(age)) || Number(age) < 18 || Number(age) > 65) errors.age = 'Age must be between 18 and 65.';
  return { valid: Object.keys(errors).length === 0, errors };
}
