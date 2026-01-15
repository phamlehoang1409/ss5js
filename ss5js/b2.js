
let array = [15, 23, 8, 42, 16, 9, 35, 28, 5, 31];
let maxValue = array[0];
let maxIndex = 0;

for (let i = 1; i < array.length; i++) {
    if (array[i] > maxValue) {
        maxValue = array[i];
        maxIndex = i;
    }
}

console.log("Phần tử lớn nhất:", maxValue);