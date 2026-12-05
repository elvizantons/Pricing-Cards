
// Get the Monthly and Yearly buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get all plan prices and billing labels
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to change the billing period
function setPeriod(period) {

    // Update all plan prices
    prices.forEach(price => {
        price.textContent = price.dataset[period];
    });

    // Update the billing labels
    units.forEach(unit => {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    // Update the active button appearance
    monthlyButton.classList.toggle("active", period === "monthly");
    yearlyButton.classList.toggle("active", period === "yearly");

    // Update accessibility states
    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

// Listen for Monthly button clicks
monthlyButton.addEventListener("click", () => {
    setPeriod("monthly");
});

// Listen for Yearly button clicks
yearlyButton.addEventListener("click", () => {
    setPeriod("yearly");
});

// Show Monthly prices when the page first loads
setPeriod("monthly");
