function fetchDataWithCallback(callback) {
  console.log("Fetching data...");

  setTimeout(() => {
    let data = "Mission Accomplished";
    callback(data); // invoke callback with the data
  }, 2000);
}

// Example usage:
fetchDataWithCallback(function(result) {
  console.log("Callback received:", result);
});
