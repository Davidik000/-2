// Задание 1. Возведение в степень
function pow(x, n) {
  if (typeof x !== 'number' || typeof n !== 'number' || n < 0 || n % 1 !== 0) {
    throw new TypeError('x должно быть числом, а n — неотрицательным целым числом');
  }

  let result = 1;
  for (let i = 0; i < n; i += 1) {
    result *= x;
  }
  return result;
}

// Задание 2. Наибольший общий делитель
function gcd(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number' ||
      a < 0 || b < 0 || a % 1 !== 0 || b % 1 !== 0) {
    throw new TypeError('a и b должны быть неотрицательными целыми числами');
  }

  // Алгоритм Евклида
  while (b !== 0) {
    const remainder = a % b;
    a = b;
    b = remainder;
  }
  return a;
}

// Задание 3. Наименьшая цифра числа
function minDigit(x) {
  if (typeof x !== 'number' || x < 0 || x % 1 !== 0) {
    throw new TypeError('x должно быть неотрицательным целым безопасным числом');
  }

  if (x === 0) {
    return 0;
  }

  let minimum = 9;
  while (x > 0) {
    const digit = x % 10;
    if (digit < minimum) {
      minimum = digit;
    }
    x = (x - digit) / 10;
  }
  return minimum;
}

// Задание 4. Числа Фибоначчи
// BigInt нужен для точного результата, поскольку F(1000) не помещается в Number.
function fibb(n) {
  if (typeof n !== 'number' || n < 0 || n > 1000 || n % 1 !== 0) {
    throw new RangeError('n должно быть целым числом от 0 до 1000');
  }

  if (n === 0) return 0n;
  if (n === 1) return 1n;

  let previous = 0n;
  let current = 1n;

  for (let i = 2; i <= n; i += 1) {
    const next = previous + current;
    previous = current;
    current = next;
  }

  return current;
}

// Задание 5. Правильная форма слова «запись»
function pluralizeRecords(n) {
  if (typeof n !== 'number' || n < 0 || n % 1 !== 0 || !Number.isSafeInteger(n)) {
    throw new TypeError('n должно быть неотрицательным целым безопасным числом');
  }

  const lastTwoDigits = n % 100;
  const lastDigit = n % 10;
  let word = 'записей';

  if (lastTwoDigits < 11 || lastTwoDigits > 14) {
    if (lastDigit === 1) {
      word = 'запись';
    } else if (lastDigit >= 2 && lastDigit <= 4) {
      word = 'записи';
    }
  }

  const verbForm = lastDigit === 1 && lastTwoDigits !== 11
    ? 'была найдена'
    : 'было найдено';

  return `В результате выполнения запроса ${verbForm} ${n} ${word}`;
}

// Задание 6. Сортировка массива объектов без Array.sort()
function getSortedArray(array, key) {
  const result = [];

  // Создаём копию, чтобы не менять исходный массив.
  for (let i = 0; i < array.length; i += 1) {
    result[i] = array[i];
  }

  // Сортировка вставками. Она сохраняет порядок равных элементов.
  for (let i = 1; i < result.length; i += 1) {
    const current = result[i];
    let j = i - 1;

    while (j >= 0 && result[j][key] > current[key]) {
      result[j + 1] = result[j];
      j -= 1;
    }

    result[j + 1] = current;
  }

  return result;
}

// Задание 7. Шифр Цезаря для русского алфавита из 33 букв
// Расшифрованное сообщение «эзтыхз фзъзъз» при сдвиге 8: «хакуна матата».
function cesar(str, shift, action) {
  const alphabet = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя';
  const upperAlphabet = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';

  if (typeof str !== 'string') {
    throw new TypeError('str должна быть строкой');
  }
  if (typeof shift !== 'number' || shift % 1 !== 0) {
    throw new TypeError('shift должен быть целым числом');
  }
  if (action !== 'encode' && action !== 'decode') {
    throw new TypeError("action должен быть 'encode' или 'decode'");
  }

  let normalizedShift = shift % 33;
  if (normalizedShift < 0) {
    normalizedShift += 33;
  }
  if (action === 'decode') {
    normalizedShift = (33 - normalizedShift) % 33;
  }

  let result = '';

  for (let i = 0; i < str.length; i += 1) {
    const char = str[i];
    let position = -1;
    let isUpperCase = false;

    for (let j = 0; j < 33; j += 1) {
      if (char === alphabet[j]) {
        position = j;
        break;
      }
      if (char === upperAlphabet[j]) {
        position = j;
        isUpperCase = true;
        break;
      }
    }

    if (position === -1) {
      result += char;
    } else {
      const newPosition = (position + normalizedShift) % 33;
      result += isUpperCase ? upperAlphabet[newPosition] : alphabet[newPosition];
    }
  }

  return result;
}

// Задание 8. Класс калькулятора
class Calculator {
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error('Деление на ноль невозможно');
    }
    return a / b;
  }
}

// Задание 8. Проверка простого числа
function isPrime(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 2) {
    return false;
  }

  for (let divisor = 2; divisor * divisor <= n; divisor += 1) {
    if (n % divisor === 0) {
      return false;
    }
  }

  return true;
}

module.exports = {
  pow,
  gcd,
  minDigit,
  fibb,
  pluralizeRecords,
  getSortedArray,
  cesar,
  Calculator,
  isPrime
};


// Пример для задания 6: вывод исходного и отсортированного массивов в консоль.
// Запуск: node src/tasks.js
if (require.main === module) {
  const exampleArray = [
    { name: 'Иван', age: 25 },
    { name: 'Анна', age: 19 },
    { name: 'Пётр', age: 22 }
  ];

  console.log('Исходный массив:');
  console.log(exampleArray);
  console.log('Отсортированный массив по ключу age:');
  console.log(getSortedArray(exampleArray, 'age'));
}
