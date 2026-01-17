function toggleTheme() {
  document.body.classList.toggle("dark");
}

function createAndRedirect() {
  const text = document.getElementById("qrText").value;
  const bgColor = document.getElementById("colorPicker").value;

  if (!text.trim()) {
    alert("Please enter text or URL");
    return;
  }

  localStorage.setItem("qrText", text);
  localStorage.setItem("bgColor", bgColor);

  window.location.href = "result.html";
}

