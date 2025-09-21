function calculateBMI() {
      let height = document.getElementById("height").value;
      let weight = document.getElementById("weight").value;
      let result = document.getElementById("result");

      if (height === "" || weight === "") {
        result.innerHTML = "⚠️ Please enter valid details!";
        return;
      }

      // convert height cm to meter
      height = height / 100;

      let bmi = (weight / (height * height)).toFixed(2);

      let status = "";
      if (bmi < 18.5) status = "Underweight";
      else if (bmi >= 18.5 && bmi < 24.9) status = "Normal";
      else if (bmi >= 25 && bmi < 29.9) status = "Overweight";
      else status = "Obese";

      result.innerHTML = `Your BMI is <b>${bmi}</b> (${status})`;
    }