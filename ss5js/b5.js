let n = parseInt(prompt("Nhập n:"));
let mang = [];
let tong = 0;

for (let i = 0; i < n; i++) {
    let kyTu = prompt("Nhập ký tự:");
    mang.push(kyTu);

    if (kyTu !== "" && kyTu >= '0' && kyTu <= '9') {
        tong += Number(kyTu);
    }
}

console.log(tong);