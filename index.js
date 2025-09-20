// batteryBatches array as expected by the test
const batteryBatches = [4, 5, 3, 6, 2, 11]; // sums to 31

// Use reduce() to get the total
const totalBatteries = batteryBatches.reduce((total, batch) => total + batch, 0);

console.log(totalBatteries); // 31


