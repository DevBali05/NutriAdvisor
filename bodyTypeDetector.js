 function detectBodyType() {
      const name = document.getElementById("name").value.trim();
      const heightFeet = parseFloat(document.getElementById("height").value);
      const weight = parseFloat(document.getElementById("weight").value);
      const structure = document.getElementById("structure").value;
      const metabolism = document.getElementById("metabolism").value;

      const resultDiv = document.getElementById("dietResult");

      if (!name) {
        resultDiv.innerHTML = `<h3 style="color:red;">Please enter your name.</h3>`;
        return;
      }
      if (!heightFeet || !weight) {
        resultDiv.innerHTML = `<h3 style="color:red;">Please enter both height and weight.</h3>`;
        return;
      }

      // Convert feet to cm
      const heightCm = heightFeet * 30.48;
      const bmi = (weight / ((heightCm / 100) ** 2)).toFixed(1);
      let bodyType = "";
      let explanation = "";
      let category = "";

      if ((structure === "slim" && metabolism === "fast") || bmi < 18.5) {
        bodyType = "Ectomorph (Slim and lean body)";
        category = "Underweight";
        explanation = "Your body is slim and lean. You usually find it hard to gain weight because of a fast metabolism. You may need to work harder to build muscle and strength.";
      } else if ((structure === "average" && metabolism === "normal") || (bmi >= 18.5 && bmi <= 24.9)) {
        bodyType = "Mesomorph (Athletic or fit body)";
        category = "Normal weight";
        explanation = "You have a moderate body type, neither too slim nor too heavy. Your metabolism works normally, and you can gain or lose weight fairly easily. You tend to get fit quickly with exercise.";
      } else if ((structure === "heavy" && metabolism === "slow") || bmi >= 25) {
        bodyType = "Endomorph (Heavy or round body)";
        category = "Overweight or Obese";
        explanation = "You have a heavier, rounder body shape. Your metabolism is slower, so gaining weight is easier. You may need to watch your diet and exercise carefully to manage your weight.";
      } else {
        bodyType = "Mixed or Normal Body Type";
        category = "Normal weight";
        explanation = "Your body has mixed features. Your metabolism and body structure may vary, so it’s best to adjust your diet and exercise to fit your personal needs.";
      }

      const diet = `<p><strong>Your body type is:</strong> ${bodyType}</p>
                    <p><strong>Explanation:</strong> ${explanation}</p>`;

      resultDiv.innerHTML = `
        <h3>Hello ${name}!</h3>
        <p><strong>Your BMI:</strong> ${bmi} (${category})</p>
        ${diet}
      `;

      resultDiv.scrollIntoView({ behavior: 'smooth' });
    }