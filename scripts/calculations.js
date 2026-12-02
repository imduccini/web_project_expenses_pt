let expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 28],
  ["subscriptions", 12],
];
let budgetValue = 0;
let totalExpensesValue = 0;

for (let i = 0; i < expenseEntries.length; i++) {
  totalExpensesValue = totalExpensesValue + expenseEntries[i][1];
}

function calculateAverageExpense() {
  if (expenseEntries.length > 0) {
    return totalExpensesValue / expenseEntries.length;
  }
}

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}
let balanceColor = "green";
function updateBalanceColor() {
  if (calculateBalance() < 0) {
    balanceColor = "red";
  } else if (calculateBalance() < budgetValue / 4) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}

function calculateCategoryExpenses(category) {
  let sum = 0;
  for (let i = 0; i < expenseEntries.length; i++) {
    if (expenseEntries[i][0] === category) {
      sum = sum + expenseEntries[i][1];
    }
  }
  return sum;
}

// sum = 0 "cofrinho" i começa valendo 0, enquanto o valor de i for menor que o tamanho da array, incremento de 1 somado ao valor de i a cada loop. Se a string de cada rodada da array expenseEntries na posição 1 for igual ao argumento recebido pelo parametro category da função, sum "cofrinho" sera igual a sum + o valor da array expenseEntries de cada rodada na posição 2 "gastos da categoria". Retorne o valor de Sum Apos isso.//

const categories = [
  "home",
  "groceries",
  "restaurants",
  "transport",
  "subscriptions",
];

function calculateLargestCategory() {
  const categoriesTotals = [];
  for (let i = 0; i < categories.length; i++) {
    let totalValue = calculateCategoryExpenses(categories[i]);
    categoriesTotals.push([categories[i], totalValue]);
  }
  let nameOfTheCategory = "";
  let atm = 0;
  for (let i = 0; i < categoriesTotals.length; i++) {
    if (categoriesTotals[i][1] > atm) {
      atm = categoriesTotals[i][1];
      nameOfTheCategory = categoriesTotals[i][0];
    }
  }
  return nameOfTheCategory;
}
//calcular a categoria que teve a maior despesa
//criar a função
//calcular todas as despesas (total de cada uma por categoria)
//criar uma array com os nomes de cada categoria e criar um for loop para pegar um nome de cada vez e chamar a função calculateCategoryExpenses
//criar uma array com esses valores totais com um arra aninhado para cada categoria
//ex: [["home",300],["groceries",800]["transport,100"],["restaurant",80]]
//chamar categoria por cateogira para descobrir qual delas teve a maior despesa entre todas
// usar o for pra pegar um array alinhado de cada vez e comparação com if,

// criar uma function addExpenseEntry que recebe um array contendo categoria e valor como parametro
//atualizar a variavel totalExpensesValue e o array expenseEntries

function addExpenseEntry(entry) {
  expenseEntries.push(entry);
  totalExpensesValue += entry[1];
  updateBalanceColor();
}
