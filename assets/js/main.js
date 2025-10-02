(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const status = document.getElementById('status');
  if (status) {
    status.innerHTML = '<strong>Deployment Status:</strong> This file was last built at ' + new Date().toLocaleString();
  }
})();
