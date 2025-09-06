
    function generateDietPlan() {
      const name = document.getElementById("name").value.trim();
      const age = parseInt(document.getElementById("age").value);
      const gender = document.getElementById("gender").value;
      const heightFeet = parseFloat(document.getElementById("height").value);
      const weight = parseFloat(document.getElementById("weight").value);
      const goal = document.getElementById("goal").value;

      if (!name || !age || !gender || !heightFeet || !weight || !goal) {
        alert("Please enter valid input values.");
        return;
      }

      const heightMeters = heightFeet * 0.3048;
      const bmi = (weight / (heightMeters * heightMeters)).toFixed(2);

      let category = "";
      if (bmi < 18.5) category = "Underweight";
      else if (bmi < 24.9) category = "Normal weight";
      else if (bmi < 29.9) category = "Overweight";
      else category = "Obese";

      // Personalized diet plan logic
      let diet = "";
      if (goal === "gain") {
        if (age < 18) {
          diet = `<h3>👦 Teen Weight Gain Plan</h3>
            <ul>
              <li>🥛 Breakfast: Milk, boiled eggs, paratha with yogurt</li>
              <li>🍌 Snack: Banana shake with almonds</li>
              <li>🍗 Lunch: Rice, chicken curry, salad</li>
              <li>🥚 Evening: Dates, boiled egg</li>
              <li>🍲 Dinner: Roti, daal/chicken, salad</li>
            </ul>`;
        } else if (age >= 18 && age < 40) {
          diet = `<h3>🧑 Adult Weight Gain Plan</h3>
            <ul>
              <li>🥚 Breakfast: 3 boiled eggs, oats with milk</li>
              <li>🥪 Snack: Peanut butter sandwich, banana</li>
              <li>🍗 Lunch: Rice, chicken/fish, salad</li>
              <li>🥤 Evening: Milkshake, dry fruits</li>
              <li>🍲 Dinner: Roti, chicken curry, vegetables</li>
              <li>🥛 Before Bed: Milk with honey</li>
            </ul>`;
        } else {
          diet = `<h3>👴 Senior Weight Gain Plan</h3>
            <ul>
              <li>🥣 Breakfast: Oats with milk, 2 boiled eggs</li>
              <li>🍯 Snack: Banana with honey</li>
              <li>🍛 Lunch: Rice with daal/chicken, salad</li>
              <li>🍎 Evening: Soft fruits, yogurt</li>
              <li>🍲 Dinner: Roti, soup, grilled fish/chicken</li>
            </ul>`;
        }
      } 
      else if (goal === "loss") {
        diet = `<h3>⚖️ Weight Loss Plan</h3>
          <ul>
            <li>🌞 Morning: Warm water with lemon, boiled egg, green tea</li>
            <li>🍏 Snack: Apple/orange</li>
            <li>🍴 Lunch: Roti, grilled chicken/daal, salad</li>
            <li>☕ Evening: Black coffee, roasted chickpeas</li>
            <li>🥗 Dinner: Vegetable soup, grilled fish</li>
          </ul>`;
      } 
      else if (goal === "muscle") {
        diet = `<h3>💪 Muscle Building Plan</h3>
          <ul>
            <li>🍳 Breakfast: 4 eggs, oats with milk, banana</li>
            <li>🏋️ Pre-Workout: Peanut butter sandwich, black coffee</li>
            <li>🥤 Post-Workout: Protein shake, fruit</li>
            <li>🍚 Lunch: Brown rice, chicken/fish, vegetables</li>
            <li>🥛 Evening: Yogurt, dry fruits</li>
            <li>🍲 Dinner: Roti, chicken/paneer, salad</li>
            <li>🌙 Before Bed: Milk with dates</li>
          </ul>`;
      }

      const resultDiv = document.getElementById("dietResult");
      resultDiv.innerHTML = `
        <h3>👋 Hello ${name}!</h3>
        <p><strong>Your BMI:</strong> ${bmi} (${category})</p>
        ${diet}
      `;
      resultDiv.scrollIntoView({ behavior: 'smooth' });
    }