const {
  pow,
  gcd,
  minDigit,
  fibb,
  pluralizeRecords,
  getSortedArray,
  cesar,
  Calculator,
  isPrime
} = require('../src/tasks');

describe('Задание 1. pow()', () => {
  test.each([
    [2, 3, 8],
    [5, 0, 1],
    [-2, 3, -8],
    [3, 2, 9],
    [1.5, 2, 2.25]
  ])('pow(%s, %s) возвращает %s', (x, n, expected) => {
    expect(pow(x, n)).toBe(expected);
  });
});

describe('Задание 2. gcd()', () => {
  test.each([
    [12, 18, 6],
    [25, 10, 5],
    [7, 13, 1],
    [0, 8, 8],
    [0, 0, 0]
  ])('gcd(%s, %s) возвращает %s', (a, b, expected) => {
    expect(gcd(a, b)).toBe(expected);
  });
});

describe('Задание 3. minDigit()', () => {
  test.each([
    [5832, 2],
    [9076, 0],
    [1111, 1],
    [9, 9],
    [0, 0]
  ])('minDigit(%s) возвращает %s', (x, expected) => {
    expect(minDigit(x)).toBe(expected);
  });
});

describe('Задание 4. fibb()', () => {
  test.each([
    [0, 0n],
    [1, 1n],
    [2, 1n],
    [3, 2n],
    [10, 55n],
    [50, 12586269025n]
  ])('fibb(%s) возвращает %s', (n, expected) => {
    expect(fibb(n)).toBe(expected);
  });

  test('fibb(1000) возвращает точное большое число', () => {
    expect(fibb(1000).toString().length).toBe(209);
  });
});

describe('Задание 5. pluralizeRecords()', () => {
  test.each([
    [0, 'В результате выполнения запроса было найдено 0 записей'],
    [1, 'В результате выполнения запроса была найдена 1 запись'],
    [2, 'В результате выполнения запроса было найдено 2 записи'],
    [4, 'В результате выполнения запроса было найдено 4 записи'],
    [5, 'В результате выполнения запроса было найдено 5 записей'],
    [11, 'В результате выполнения запроса было найдено 11 записей'],
    [14, 'В результате выполнения запроса было найдено 14 записей'],
    [21, 'В результате выполнения запроса была найдена 21 запись'],
    [22, 'В результате выполнения запроса было найдено 22 записи'],
    [25, 'В результате выполнения запроса было найдено 25 записей'],
    [101, 'В результате выполнения запроса была найдена 101 запись'],
    [111, 'В результате выполнения запроса было найдено 111 записей']
  ])('pluralizeRecords(%s) формирует правильную фразу', (n, expected) => {
    expect(pluralizeRecords(n)).toBe(expected);
  });
});

describe('Задание 6. getSortedArray()', () => {
  test.each([
    [
      'числовому ключу',
      [
        { name: 'Иван', age: 25 },
        { name: 'Анна', age: 19 },
        { name: 'Пётр', age: 22 }
      ],
      'age',
      [
        { name: 'Анна', age: 19 },
        { name: 'Пётр', age: 22 },
        { name: 'Иван', age: 25 }
      ]
    ],
    [
      'строковому ключу',
      [{ city: 'Москва' }, { city: 'Казань' }, { city: 'Сочи' }],
      'city',
      [{ city: 'Казань' }, { city: 'Москва' }, { city: 'Сочи' }]
    ]
  ])('сортирует объекты по %s', (_description, source, key, expected) => {
    const firstItemBeforeSorting = source[0];
    expect(getSortedArray(source, key)).toEqual(expected);
    // Проверяем, что исходный массив не изменился.
    expect(source[0]).toBe(firstItemBeforeSorting);
  });

  test('обрабатывает пустой массив', () => {
    expect(getSortedArray([], 'age')).toEqual([]);
  });
});

describe('Задание 7. cesar()', () => {
  test.each([
    ['Привет, Ёж!', 3],
    ['ёж', -2],
    ['АБВГД', 8],
    ['Проверка без сдвига', 0]
  ])('шифрует и расшифровывает строку %s со сдвигом %s', (original, shift) => {
    const encoded = cesar(original, shift, 'encode');
    expect(cesar(encoded, shift, 'decode')).toBe(original);
  });

  test('оставляет символы вне русского алфавита без изменений', () => {
    expect(cesar('Hello, 123!', 5, 'encode')).toBe('Hello, 123!');
  });

  test('расшифровывает сообщение из задания', () => {
    expect(cesar('эзтыхз фзъзъз', 8, 'decode')).toBe('хакуна матата');
  });
});

describe('Задание 8. Калькулятор', () => {
  const calculator = new Calculator();

  test.each([
    ['сложение', () => calculator.add(4, 3), 7],
    ['вычитание', () => calculator.subtract(4, 3), 1],
    ['умножение', () => calculator.multiply(4, 3), 12],
    ['деление', () => calculator.divide(12, 3), 4]
  ])('%s работает правильно', (operation, calculation, expected) => {
    expect(calculation()).toBe(expected);
  });

  test('деление на ноль вызывает ошибку', () => {
    expect(() => calculator.divide(10, 0)).toThrow('Деление на ноль невозможно');
  });
});

describe('Задание 8. isPrime()', () => {
  test.each([
    [0, false],
    [1, false],
    [2, true],
    [3, true],
    [4, false],
    [7, true],
    [9, false],
    [13, true],
    [25, false],
    [97, true],
    [-5, false]
  ])('isPrime(%s) возвращает %s', (n, expected) => {
    expect(isPrime(n)).toBe(expected);
  });
});
