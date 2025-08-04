const asyncLog = async (arr) => {
  let delay = 1000;

  const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  for (const item of arr) {
    await wait(delay);
    console.log(item);
    delay *= 2;
  }
};
