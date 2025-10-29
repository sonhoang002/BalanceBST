export default class RemoveDup {
  constructor(array) {
    this.array = this.removeDuplication(array);
  }

  removeDuplication(array) {
    let left = 0,
      right = left + 1;
    let res = new Array();

    while (right < array.length) {
      if (array[left] !== array[right]) {
        res.push(array[left]);
        left = right;
      } else {
        right++;
      }
    }

    res.push(array[left]);

    return res;
  }
}
