// Interactive: Copy server IP & fake application form
document.getElementById('copy-ip-btn').addEventListener('click', function() {
  const ip = document.getElementById('server-ip').textContent.trim();
  navigator.clipboard.writeText(ip).then(function() {
    document.getElementById('copy-status').textContent = "Copied!";
    setTimeout(() => document.getElementById('copy-status').textContent = '', 1300);
  });
});

// Demo application form handler -- replace with real backend as needed
document.getElementById('application-form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('form-success').style.display = 'block';
  setTimeout(() => {
    document.getElementById('form-success').style.display = 'none';
    document.getElementById('application-form').reset();
  }, 2000);
});
