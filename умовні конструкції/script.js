// ===== Завдання 1 =====
{
  const input = prompt('Завдання 1. Введіть ціле число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Потрібно ввести ціле число');
  } else {
    const num = Number(input);
    if (!Number.isInteger(num)) {
      console.log('Потрібно ввести ціле число');
    } else if (num % 2 === 0) {
      console.log(`Число ${num} парне`);
    } else {
      console.log(`Число ${num} непарне`);
    }
  }
}

// ===== Завдання 2 =====
{
  const input = prompt('Завдання 2. Введіть число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const num = Number(input);
    if (Number.isNaN(num)) {
      console.log('Введено некоректне число');
    } else if (num > 0) {
      console.log(`Число ${num} додатне`);
    } else if (num < 0) {
      console.log(`Число ${num} від'ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}

// ===== Завдання 3 =====
{
  const inputA = prompt('Завдання 3. Введіть перше число:');
  const inputB = prompt('Завдання 3. Введіть друге число:');

  if (inputA === null || inputB === null) {
    console.log('Введення скасовано');
  } else if (inputA.trim() === '' || inputB.trim() === '') {
    console.log('Потрібно ввести обидва числа');
  } else {
    const a = Number(inputA);
    const b = Number(inputB);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log('Обидва значення мають бути числами');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}

// ===== Завдання 4 =====
{
  const input = prompt('Завдання 4. Введіть оцінку (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Оцінка має бути цілим числом від 1 до 12');
  } else {
    const score = Number(input);
    const isValidScore = Number.isInteger(score) && score >= 1 && score <= 12;

    if (!isValidScore) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (score <= 3) {
      console.log('Початковий рівень');
    } else if (score <= 6) {
      console.log('Середній рівень');
    } else if (score <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}

// ===== Завдання 5 =====
{
  const input = prompt('Завдання 5. Введіть номер місяця (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Такого місяця немає');
  } else {
    const month = Number(input);

    if (!Number.isInteger(month) || month < 1 || month > 12) {
      console.log('Такого місяця немає');
    } else if (month === 12 || month === 1 || month === 2) {
      console.log('Зима');
    } else if (month >= 3 && month <= 5) {
      console.log('Весна');
    } else if (month >= 6 && month <= 8) {
      console.log('Літо');
    } else {
      console.log('Осінь');
    }
  }
}

// ===== Завдання 6 =====
{
  const input = prompt('Завдання 6. Введіть температуру повітря (°C):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const t = Number(input);

    if (Number.isNaN(t)) {
      console.log('Введіть коректне числове значення температури');
    } else if (t < -10) {
      console.log('Дуже холодно, краще залишитися вдома');
    } else if (t >= -10 && t <= 0) {
      console.log('Зимова куртка, шапка й рукавиці');
    } else if (t > 0 && t <= 10) {
      console.log('Демісезонна куртка');
    } else if (t > 10 && t <= 20) {
      console.log('Светр або вітровка');
    } else {
      console.log('Футболка');
    }
  }
}

// ===== Завдання 7 =====
{
  const input = prompt('Завдання 7. Введіть рік:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const year = Number(input);

    if (!Number.isInteger(year) || year <= 0) {
      console.log('Введіть коректний рік');
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
      console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
    }
  }
}

