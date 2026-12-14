document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calorie-form');
  const foodInput = document.getElementById('food');
  const calorieInput = document.getElementById('calories');
  const list = document.getElementById('calorie-list');
  const totalCalories = document.getElementById('total-calories');
  const resetBtn = document.getElementById('reset-btn');

  let calorieData = [];

  const updateTotalCalories = () => {
    const total = calorieData.reduce((sum, item) => sum + item.calories, 0);
    totalCalories.textContent = total;
  };

  const renderList = () => {
    list.innerHTML = '';
    calorieData.forEach((item, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        ${item.food} - ${item.calories} kcal 
        <button class="delete-btn" data-index="${index}">&times;</button>
      `;
      list.appendChild(li);
    });
  };

  const addItem = (food, calories) => {
    calorieData.push({ food, calories });
    updateTotalCalories();
    renderList();
  };

  const deleteItem = (index) => {
    calorieData.splice(index, 1);
    updateTotalCalories();
    renderList();
  };

  const resetAll = () => {
    calorieData = [];
    updateTotalCalories();
    renderList();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const food = foodInput.value.trim();
    const calories = parseInt(calorieInput.value);
    if (food && calories > 0) {
      addItem(food, calories);
      foodInput.value = '';
      calorieInput.value = '';
    }
  });

  list.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
      const index = e.target.getAttribute('data-index');
      deleteItem(index);
    }
  });

  resetBtn.addEventListener('click', resetAll);
});
