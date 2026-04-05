export function getSummary(transactions) 
{
    let income = 0;
    let expense = 0;

    transactions.forEach((txn) => {
        if (txn.type === "income") {
            income += txn.amount;
        } else if (txn.type === "expense") {
            expense += txn.amount;
        }
    });

    return { 
        income,
        expense,
        balance: income - expense,
    };
}