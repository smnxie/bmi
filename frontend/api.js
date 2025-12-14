document.getElementById("calculate").addEventListener("click", async () => {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const resultDiv = document.getElementById("result");

  if (!weight || !height || weight <= 0 || height <= 0) {
    resultDiv.textContent = "Please enter valid positive numbers!";
    resultDiv.style.color = "black";
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/api/bmi/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weight, height }),
    });


    const data = await response.json();

    if (data.error) {
      resultDiv.textContent = data.error;
      resultDiv.style.color = "black";
      return;
    }

    resultDiv.textContent = `BMI: ${data.bmi} (${data.category})`;
    resultDiv.style.color = data.color;

  } catch (error) {
    resultDiv.textContent = "Error connecting to backend";
    resultDiv.style.color = "black";
  }
});
