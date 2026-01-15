let arr = [];
for (let i = 0; i < 10; i++) {
  arr.push(Math.floor(Math.random() * 20));
}

console.log("Mảng số nguyên:", arr);

let count = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] >= 10) {
    count++;
  }
}

console.log("Số lượng số nguyên lớn hơn hoặc bằng 10 là:", count);