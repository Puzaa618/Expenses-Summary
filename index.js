const expenses = 
[
    { id: 1, category: 'food', amount: 24 },
    { id: 2, category: 'transport', amount: 15 },
    { id: 3, category: 'food', amount: 18 },
    { id: 4, category: 'books', amount: 40 }
];

function calculateTotal(expenses)
{
/*    let total = 0;
    for(const product of expenses)
        {                                    Same shit but for..of or reduce()
            total += product.amount
        }
*/
    const total = expenses.reduce((sum, product) => sum + product.amount, 0);

    return total;
}
function calculateCategoryTotal(expenses, category)
{
    const categoryClass = expenses.filter(expense => expense.category === category );
    const totalByCategory = categoryClass.reduce((sum, product) => sum + product.amount, 0);

    return totalByCategory;
}
function findLargestExpense(expenses)
{
    const largestExpense = expenses.reduce((accumulator, element) =>
        {
            if(element.amount > accumulator.amount)
                {
                    return element;
                }
            else
                {
                    return accumulator;
                }
        });

    return largestExpense;
}
function createExpenseSummary(expenses)
{
    const total = calculateTotal(expenses);
    const foodTotal = calculateCategoryTotal(expenses, "food");
    const transportTotal = calculateCategoryTotal(expenses, "transport");
    const largestExpense = findLargestExpense(expenses); 
    return{
        total,
        foodTotal,
        transportTotal,
        largestExpense
    };
}

console.log(calculateCategoryTotal(expenses, "food")); // 42
console.log(calculateCategoryTotal(expenses, "health")); // 0
console.log(findLargestExpense(expenses)); // { id: 4, category: 'books', amount: 40 }
console.log(createExpenseSummary(expenses)); // { total: 97, foodTotal: 42, transportTotal: 15, largestExpense: { id: 4, category: "books", amount: 40 } }
