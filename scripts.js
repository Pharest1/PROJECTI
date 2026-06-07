// Handle patient registration (front-end only)
document.getElementById("patientForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const symptoms = document.getElementById("symptoms").value;
  alert(`Patient Registered: ${name}, Age: ${age}, Symptoms: ${symptoms}`);
});
