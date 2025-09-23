function rateLimiter(fn, limit) {
  let lastCalled = 0; // store the last time fn was called

  return function(...args) {
    let now = Date.now();

    if (now - lastCalled >= limit) {
      lastCalled = now;
      return fn(...args); // call original function
    } else {
      return "Rate limit exceeded";
    }
  };
}

// Example usage:
function sayHello(name) {
  return `Hello, ${name}!`;
}

let limitedHello = rateLimiter(sayHello, 3000); // 3 seconds

console.log(limitedHello("Shivansh")); // ✅ First call works
console.log(limitedHello("Shivansh")); // ❌ Too soon -> "Rate limit exceeded"

setTimeout(() => {
  console.log(limitedHello("Shivansh")); // ✅ Works again after 3s
}, 4000);
