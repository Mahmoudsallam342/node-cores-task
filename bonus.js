/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
let arr = [2, 3, 4, 7, 11];
let k = 5;
var findKthPositive = function (arr, k) {
  let missingInt = 0;
  let exist = 1;
  let i = 0;
  while (true) {
    if (i < arr.length && arr[i] == exist) {
      i++;
    } else {
      missingInt++;
      if (missingInt == k) {
        return exist;
      }
    }
    exist++;
  }
};

console.log(findKthPositive(arr, k));
