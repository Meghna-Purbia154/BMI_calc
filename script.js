function calculateBMI() {
  const height = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("result");

  if (!height || !weight || height <= 0 || weight <= 0) {
    result.textContent = "Please enter valid height and weight!";
    result.style.color = "yellow";
    return;
  }

  const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

  let status = "";
  if (bmi < 18.5) status = "Underweight 😔";
  else if (bmi < 25) status = "Normal 😊";
  else if (bmi < 30) status = "Overweight 😐";
  else status = "Obese 😟";

  result.textContent = `Your BMI is ${bmi} (${status})`;
  result.style.color = "white";
}
