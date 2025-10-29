export default class Sorted {
  constructor(array) {
    this.array = this.mergeSort(array);
  }

  mergeSort(arr) {
    if (arr.length <= 1) {
      return arr;
    }

    const mid = Math.floor(arr.length / 2);

    const leftArr = arr.slice(0, mid);
    const rightArr = arr.slice(mid);

    const sortedLeftArr = this.mergeSort(leftArr);
    const sortedRightArr = this.mergeSort(rightArr);

    return this.merge(sortedLeftArr, sortedRightArr);
  }

  merge(left, right) {
    let i = 0,
      j = 0,
      k = 0;
    let res = new Array();

    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        res[k++] = left[i++];
      } else {
        res[k++] = right[j++];
      }
    }

    while (i < left.length) {
      res[k++] = left[i++];
    }

    while (j < right.length) {
      res[k++] = right[j++];
    }

    return res;
  }
}
