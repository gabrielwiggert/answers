function getMaxValue(carrotTypes, capacity) {
  const max_value = new Array(capacity + 1).fill(0);

  for (let j = 1; j <= capacity; j++) {
    for (const carrot of carrotTypes) {
      if (carrot.kg <= j) {
        max_value[j] = Math.max(max_value[j], carrot.price + max_value[j - carrot.kg]);
      }
    }
  }

  return max_value[capacity];
}
