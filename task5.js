const employees = [
    { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
    { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
    { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
    { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];
function totaleSalary(employees) {
    let totaleSalaryCost = 0;
    for (const employe of employees) {
        let totalIncrement = employe.increment * employe.experience;
        let employeSalary = employe.starting + totalIncrement;
        totaleSalaryCost = totaleSalaryCost + employeSalary;

    }
    return `${totaleSalaryCost}tk`
}

let salaryCost = totaleSalary(employees);
console.log(salaryCost);
