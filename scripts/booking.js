/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?
let cost_per_day = 35;
let days_selected = 0;
const days = document.querySelectorAll(".day-selector li");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!
for (let i = 0; i < days.length; i = i + 1) {
  days[i].onclick = function () {
    if (days[i].classList.contains("clicked")) {
      days[i].classList.remove("clicked");
      days_selected = days_selected - 1;
    } else {
      days[i].classList.add("clicked");
      days_selected = days_selected + 1;
    }

    calculate();
  };
}

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.
document.getElementById("clear-button").onclick = function () {
  for (let i = 0; i < days.length; i++) {
    days[i].classList.remove("clicked");
  }
  days_selected = 0;
  cost_per_day = 35;
  document.getElementById("full").classList.add("clicked");
  document.getElementById("half").classList.remove("clicked");
  document.getElementById("calculated-cost").innerHTML = 0;
};

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.
document.getElementById("half").onclick = function () {
  cost_per_day = 20;
  document.getElementById("half").classList.add("clicked");
  document.getElementById("full").classList.remove("clicked");
  calculate();
};

document.getElementById("full").onclick = function () {
  cost_per_day = 35;
  document.getElementById("full").classList.add("clicked");
  document.getElementById("half").classList.remove("clicked");
  calculate();
};

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value
function calculate() {
  document.getElementById("calculated-cost").innerHTML =
    cost_per_day * days_selected;
}
