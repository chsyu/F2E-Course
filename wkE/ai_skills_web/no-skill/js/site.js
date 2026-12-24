(function () {
  const sampleBar = document.querySelector("[data-sample-bar]");
  if (sampleBar && window.self === window.top) {
    sampleBar.hidden = false;
  }
})();
