async function execute<T>(day: number, part: number, fn: () => T | Promise<T>) {
  const start = performance.now();

  let result;
  try {
    if (fn.constructor.name === "AsyncFunction") {
      result = await fn();
      return result;
    }

    result = fn();
  } finally {
    const ms = (performance.now() - start).toFixed(2);
    console.log(`Day ${day} | Part ${part} [${ms}ms] - Result:`, result);
  }
}

export default execute;
