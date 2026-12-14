function calculateBMI() {
  const age = parseInt(document.getElementById("age").value);
  const gender = document.getElementById("gender").value;
  const heightCm = parseFloat(document.getElementById("height").value);
  const weight = parseFloat(document.getElementById("weight").value);
  const result = document.getElementById("result");

  if (!age || !gender || !heightCm || !weight || heightCm <= 0 || weight <= 0) {
    result.innerHTML = `<span style="color:red;">Please enter valid inputs for all fields.</span>`;
    return;
  }


  const bmi = weight / ((heightCm / 100) ** 2);
  const roundedBMI = bmi.toFixed(2);

  // BMI Category
  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal weight";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";

  // Age-based advice
  let ageAdvice = "";
  if (age < 10) ageAdvice = "BMI may not be reliable for children. Consult a pediatrician.";
  else if (age < 20) ageAdvice = "Teenagers should prioritize a healthy diet and regular activity.";
  else if (age < 30) ageAdvice = "Build strong health habits in your 20s.";
  else if (age < 40) ageAdvice = "Focus on maintaining energy, strength, and reducing stress.";
  else if (age < 50) ageAdvice = "Stay active and watch your diet—chronic disease risks increase.";
  else if (age < 60) ageAdvice = "Monitor heart health and bone strength.";
  else ageAdvice = "Consult with a doctor as BMI can be less accurate in older adults.";

  // Weight range advice
  let weightAdvice = "";
  if (weight < 40) weightAdvice = "Your weight is below 40kg. This may indicate undernourishment. A balanced high-calorie diet is recommended.";
  else if (weight <= 50) weightAdvice = "Your weight is between 40–50kg. If you're short, this may be ideal. Otherwise, consider strength training and calorie intake.";
  else if (weight <= 60) weightAdvice = "Weight between 50–60kg is considered moderate. Maintain with balanced nutrition.";
  else if (weight <= 70) weightAdvice = "Your weight is 60–70kg. This is generally healthy depending on your height.";
  else if (weight <= 80) weightAdvice = "Your weight is 70–80kg. Ensure your BMI is in a healthy range and stay active.";
  else if (weight <= 90) weightAdvice = "Weight between 80–90kg may put strain on joints. Review diet and exercise.";
  else if (weight <= 100) weightAdvice = "Weight between 90–100kg is high. Consider medical consultation.";
  else weightAdvice = "Weight above 100kg is concerning. Seek guidance on weight loss and diet.";

  // Height range advice
  const heightInch = heightCm / 2.54;
  let heightAdvice = "";
  if (heightInch < 60) heightAdvice = "You are under 5 feet tall. Focus on strength and agility exercises.";
  else if (heightInch < 65) heightAdvice = "Your height is between 5'0\" and 5'5\". Maintain proportionate weight.";
  else if (heightInch <= 72) heightAdvice = "Height between 5'5\" and 6'0\". Maintain moderate BMI and lean muscle.";
  else heightAdvice = "You are above 6 feet tall. Taller individuals need more calories and should avoid skipping meals.";

  // Gender-based advice
  let genderAdvice = "";
  if (gender === "male") {
    genderAdvice = "Men typically have more muscle mass. Focus on balanced protein intake and resistance training.";
  } else if (gender === "female") {
    genderAdvice = "Women often have higher body fat percentages naturally. Prioritize calcium, iron, and heart health.";
  } else {
    genderAdvice = "Maintain a balanced lifestyle with attention to mental and physical health regardless of gender identity.";
  }

  // Display all combined results
  result.innerHTML = `
    <strong>Age:</strong> ${age}<br>
    <strong>Gender:</strong> ${gender.charAt(0).toUpperCase() + gender.slice(1)}<br>
    <strong>Height:</strong> ${heightCm} cm (${heightInch.toFixed(1)} inches)<br>
    <strong>Weight:</strong> ${weight} kg<br>
    <strong>Your BMI:</strong> ${roundedBMI} (${category})<br><br>
    <strong>Age Advice:</strong> ${ageAdvice}<br>
    <strong>Weight Insight:</strong> ${weightAdvice}<br>
    <strong>Height Insight:</strong> ${heightAdvice}<br>
    <strong>Gender-Based Tip:</strong> ${genderAdvice}
  `;
}
