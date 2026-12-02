// ДЗ 3 — Числа Фибоначчи: рекурсия и итерация
// Последовательность: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 ...
// fib(0) = 0, fib(1) = 1, fib(n) = fib(n - 1) + fib(n - 2)

// Рекурсивный вариант
// Базовый случай: n = 0 или n = 1, функция возвращает само n.
// Рекурсивный случай: сумма двух предыдущих чисел.
// Сложность O(2^n): каждый вызов порождает ещё два, и одни и те же
// значения пересчитываются много раз. Память O(n) — глубина стека вызовов.
function fibRecursive(n) {
  if (n <= 1) {
    return n;
  }
  return fibRecursive(n - 1) + fibRecursive(n - 2);
}

// Итерационный вариант
// Храним два последних числа и в цикле сдвигаем их вперёд.
// Сложность O(n), память O(1).
function fibIterative(n) {
  if (n <= 1) {
    return n;
  }
  let prev = 0; // fib(i - 2)
  let curr = 1; // fib(i - 1)
  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

// Проверка: оба варианта должны давать одинаковый результат
for (let n = 0; n <= 10; n++) {
  console.log(`n=${n}: рекурсия=${fibRecursive(n)}, итерация=${fibIterative(n)}`);
}

// Разница в скорости заметна на больших n
let start = Date.now();
console.log("fibRecursive(35) =", fibRecursive(35), `(${Date.now() - start} мс)`);
start = Date.now();
console.log("fibIterative(35) =", fibIterative(35), `(${Date.now() - start} мс)`);
