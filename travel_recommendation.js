// travel_recommendation.js

let travelData = {};

// Fetch JSON data
fetch("travel_recommendation_api.json")
  .then(response => response.json())
  .then(data => {
    travelData = data;
    console.log("Data loaded successfully:", travelData); // Debugging
  })
  .catch(error => console.error("Error loading JSON:", error));

// Function to display results
function displayResults(results) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = ""; // Clear previous results

  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }

  results.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.name}" class="card-img"/>
      <h3>${item.name}</h3>
      <p>${item.description}</p>
    `;

    resultsDiv.appendChild(card);
  });
}

// Search function
function searchRecommendations() {
  const input = document.getElementById("searchInput").value.toLowerCase().trim();
  let results = [];

  if (!input) {
    displayResults(results);
    return;
  }

  // Keyword handling
  if (input.includes("beach")) {
    results = travelData.beaches || [];
  } else if (input.includes("temple")) {
    results = travelData.temples || [];
  } else if (input.includes("country")) {
    // Show all countries' cities
    if (travelData.countries) {
      travelData.countries.forEach(country => {
        results = results.concat(country.cities || []);
      });
    }
  } else {
    // Check for specific country name
    if (travelData.countries) {
      travelData.countries.forEach(country => {
        if (country.name.toLowerCase() === input) {
          results = results.concat(country.cities || []);
        }
      });
    }
  }

  displayResults(results);
}

// Clear results
function clearResults() {
  document.getElementById("results").innerHTML = "";
  document.getElementById("searchInput").value = "";
}
