fetch('prices.json?v='+Date.now())
  .then(function (response) {
    return response.json();
  })
  .then(function (prices) {
    var items = document.querySelectorAll("[data-price]");
    items.forEach(function (item) {
      var key = item.getAttribute("data-price");
      if (prices[key] !== undefined) {
        item.textContent = prices[key];
      }
    });
  })
  .catch(function (error) {
    console.log("Using default HTML prices");
  });
