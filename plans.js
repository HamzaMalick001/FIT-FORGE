document.addEventListener('DOMContentLoaded', () => {
  const days = document.querySelectorAll('.day');
  const motivation = document.getElementById('motivation');

  // Determine which plan is loaded using the page title
  const planTitle = document.title.toLowerCase();

  let quotes = [];

  if (planTitle.includes("weight loss")) {
    quotes = [
      "Push yourself because no one else is going to do it for you.",
      "Sweat is fat crying. Keep going!",
      "The pain you feel today will be the strength you feel tomorrow.",
      "Don't limit your challenges, challenge your limits.",
      "Strive for progress, not perfection.",
      "One workout at a time, one day at a time.",
      "Believe in yourself and all that you are."
    ];
  } else if (planTitle.includes("muscle gain")) {
    quotes = [
      "Train hard, grow strong. 💪",
      "Strength comes from consistency.",
      "Muscles are torn in the gym, fed in the kitchen, and built in bed.",
      "Eat big, lift big, get big.",
      "Push past your limits daily.",
      "Lift heavy, rest harder.",
      "Progress is progress, no matter how small."
    ];
  } else if (planTitle.includes("body maintenance")) {
    quotes = [
      "Balance is the key to lasting fitness. 🧘",
      "Move every day, no matter how small.",
      "Recovery is just as important as training.",
      "Maintenance is a victory in itself.",
      "Stay consistent, not extreme.",
      "Healthy habits build a healthy life.",
      "Small steps each day = big results over time."
    ];
  } else {
    // Default fallback
    quotes = ["Stay active, stay healthy. 💡"];
  }

  // Highlight current day
  const today = new Date().getDay(); // Sunday = 0
  const adjustedToday = (today + 6) % 7;

  days.forEach(day => {
    if (parseInt(day.dataset.day) === adjustedToday) {
      day.classList.add('current');
    }
  });

  // Rotate quotes every 10 seconds
  function showRandomQuote() {
    const quote = quotes[Math.floor(Math.random() * quotes.length)];
    motivation.textContent = quote;
  }

  setInterval(showRandomQuote, 10000);
});
