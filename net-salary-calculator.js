// Challenge 3: Net Salary Calculator
// function to calculate net salary

function netSalary(basicSalary, benefits) {

    const nssfT1 = 8000;              // Tier I limit
    const nssfT2limit = 72000;     // Tier II limit
    const shifrate = 0.0275;     // SHIF rate
    const nssfrate = 0.06;      // NSSF rate
    const personalrelief = 2400;

    // Gross salary
    let gross_salary = basicSalary + benefits;

    // SHIF deduction
    const shifdeduction = gross_salary * shifrate;

    // NSSF deduction
    const nssftier1 = Math.min(gross_salary, nssfT1) * nssfrate;
    const nssftier2 = Math.max(0, Math.min(gross_salary, nssfT2limit) - nssfT1) * nssfrate;
    const totalNSSF = nssftier1 + nssftier2;

    // Taxable income calculation
    const taxableIncome = gross_salary - totalNSSF - shifdeduction;

    // PAYE calculation
    let paye = 0;
    let incometotax = taxableIncome

    // tax bands

    if (incometotax > 0) {
        // first band upto 24,000 @ 10%
        let band1tax = Math.min(incometotax, 24000);
        paye += band1tax * 0.10;
        incometotax -= band1tax;

    }

    if (incometotax > 0) {
        // second band  8,333 @ 25%
        let band2Tax = Math.min(incometotax, 8333);
        paye += band2Tax * 0.25;
        incometotax -= band2Tax;
    }

    if (incometotax > 0) {
        // third band 467,667 @ 30%
        let band3Tax = Math.min(incometotax, 467667);
        paye += band3Tax * 0.30;
        incometotax -= band3Tax;
    }

    if (incometotax > 0) {
        // forth band 300,000 @ 32.5%
        let band4Tax = Math.min(incometotax, 300000);
        paye += band4Tax * 0.325;
        incometotax -= band4Tax;
    }

    if (incometotax > 0) {
        // Above 800,000 @ 35%
        paye += incometotax * 0.35;
    }

    // subtract personal relief
    paye -= personalrelief;

    // check that paye isn't negative
    if (paye < 0) {
        paye = 0;
    }

    // net salary
    const netsalary = gross_salary - paye - totalNSSF - shifdeduction;

    return {
        gross_salary,
        paye,
        netsalary,
        totalNSSF,
        shifdeduction,
    };
}
console.log(netSalary(30000, 4000))
