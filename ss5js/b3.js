
let n = parseInt(prompt("Nhập số lượng phần tử của mảng :"));

let mang = [];
let demSoNguyenAm = 0;

for (let i = 0; i < n; i++) {
    let giaTri = Number(prompt("Nhập phần tử thứ " + (i + 1) + ":"));
    mang.push(giaTri);
    
    if (giaTri < 0 && Number.isInteger(giaTri)) {
        demSoNguyenAm++;
    }
}
console.log("Số lượng số nguyên âm trong mảng là:", demSoNguyenAm);