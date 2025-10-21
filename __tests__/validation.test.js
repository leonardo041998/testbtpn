import { validateEmployee } from '../src/utils/validation';

test('validation fails for short name', () => {
  const { valid, errors } = validateEmployee({ name:'Al', salary:'100', age:'20' });
  expect(valid).toBe(false);
  expect(errors.name).toBeTruthy();
});

test('validation passes for good input', () => {
  const { valid, errors } = validateEmployee({ name:'Alice', salary:'1000', age:'30' });
  expect(valid).toBe(true);
  expect(Object.keys(errors)).toHaveLength(0);
});
