function calculateSalary() {
    let basic = parseFloat(document.getElementById('basic').value) || 0;
    let hra = parseFloat(document.getElementById('hra').value) || 0;
    var pf = parseFloat(document.getElementById('pf').value) || 0;
    var tax = parseFloat(document.getElementById('tax').value) || 0;
    var otherdeduct = parseFloat(document.getElementById('otherdeduct').value) || 0;

    // Calculate totals
    var totalEarning = basic + hra;
    var totalDeduct = pf + tax + otherdeduct;
    var netSalary = totalEarning - totalDeduct;


    document.getElementById('totalEarning').value = totalEarning.toFixed(2);
    document.getElementById('totalDeduct').value = totalDeduct.toFixed(2);
    document.getElementById('netSalary').value = netSalary.toFixed(2);
} m
