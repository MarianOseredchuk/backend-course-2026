// 1. Оголошення констант (за Варіантом 1)
const currency = "usd";
const date_from = "20220707"; // 7 липня 2022
const date_to = "20220719";   // 19 липня 2022

// 2. Створення об'єкту URL з базовою адресою НБУ
const nbuUrl = new URL("https://bank.gov.ua/");

// Встановлюємо шлях (pathname) до потрібного API
nbuUrl.pathname = "NBU_Exchange/exchange_site";

// 3. Додавання параметрів за допомогою searchParams
nbuUrl.searchParams.append("start", date_from);
nbuUrl.searchParams.append("end", date_to);
nbuUrl.searchParams.append("valcode", currency);
nbuUrl.searchParams.append("json", ""); // Додаємо параметр json для відповіді у форматі JSON

// Якщо параметр "json" додається як json= (з дорівнює), 
// можна використати метод toString і прибрати зайве "=" наприкінці, 
// або API НБУ коректно обробить і звичайне &json=

// 4. Виведення готового URL у консоль
console.log(nbuUrl.toString());