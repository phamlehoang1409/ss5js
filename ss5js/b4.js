
let n = parseInt(prompt("Nhập số lượng ký tự trong mảng:"));

let mangKyTu = [];
let demKyTuSo = 0;
for (let i = 0; i < n; i++) {
    let kyTu = prompt("Nhập ký tự thứ " + (i + 1) + ":");
    
    mangKyTu.push(kyTu);
    if (kyTu >= '0' && kyTu <= '9' && kyTu.length === 1) {
        demKyTuSo++;
    }
}

console.log("Số lượng ký tự số trong mảng là:", demKyTuSo);