// Initial Verified Donors Data (Indian Cities)
let donors = [
    { name: "Rohan Verma", age: 28, bloodGroup: "O+", city: "New Delhi", phone: "9811223344", status: "Available" },
    { name: "Priya Patel", age: 25, bloodGroup: "A+", city: "Ahmedabad", phone: "9825011223", status: "Available" },
    { name: "Siddharth Nair", age: 31, bloodGroup: "O-", city: "Bengaluru", phone: "9900112233", status: "Emergency Only" },
    { name: "Ananya Deshmukh", age: 24, bloodGroup: "B+", city: "Mumbai", phone: "9820445566", status: "Available" },
    { name: "Vikramaditya Singh", age: 34, bloodGroup: "AB+", city: "Jaipur", phone: "9414055667", status: "Available" },
    { name: "Meera Krishnan", age: 29, bloodGroup: "B-", city: "Chennai", phone: "9840199887", status: "Available" }
];

// Initial Emergency Requests Data
let emergencyRequests = [
    {
        patient: "Rajesh Kulkarni",
        bloodGroup: "O-",
        hospital: "Ruby Hall Clinic, Pune",
        units: 2,
        phone: "9822012345",
        time: "15 mins ago"
    },
    {
        patient: "Kavita Gupta",
        bloodGroup: "B+",
        hospital: "Apollo Hospital, New Delhi",
        units: 3,
        phone: "9810098765",
        time: "40 mins ago"
    }
];

// Mobile Navigation Toggle
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// Toast Notification Helper
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3500);
}

// Update Live Counters in Hero Section
function updateStats() {
    document.getElementById("totalDonorsCount").textContent = donors.length;
    document.getElementById("activeRequestsCount").textContent = emergencyRequests.length;
}

// Render Donor Cards (Module 2)
function renderDonors(list) {
    const donorList = document.getElementById("donorList");
    donorList.innerHTML = "";

    if (list.length === 0) {
        donorList.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #6c757d;">No donors found matching your search criteria.</p>`;
        return;
    }

    list.forEach(donor => {
        const card = document.createElement("div");
        card.className = "donor-card";
        card.innerHTML = `
            <div>
                <div class="donor-header">
                    <span class="blood-badge">${donor.bloodGroup}</span>
                    <span class="status-pill">${donor.status}</span>
                </div>
                <div class="donor-info">
                    <h3>${donor.name}</h3>
                    <p>📍 <strong>City:</strong> ${donor.city}</p>
                    <p>🎂 <strong>Age:</strong> ${donor.age} Years</p>
                    <p>📞 <strong>Phone:</strong> +91 ${donor.phone}</p>
                </div>
            </div>
            <a href="tel:+91${donor.phone}" class="contact-btn">Call Donor Now</a>
        `;
        donorList.appendChild(card);
    });
}

// Filter Donors Function
function filterDonors() {
    const selectedBlood = document.getElementById("searchBloodGroup").value;
    const cityQuery = document.getElementById("searchCity").value.trim().toLowerCase();

    const filtered = donors.filter(donor => {
        const matchesBlood = (selectedBlood === "ALL") || (donor.bloodGroup === selectedBlood);
        const matchesCity = cityQuery === "" || donor.city.toLowerCase().includes(cityQuery);
        return matchesBlood && matchesCity;
    });

    renderDonors(filtered);
}

// Reset Search Filter
function resetSearch() {
    document.getElementById("searchBloodGroup").value = "ALL";
    document.getElementById("searchCity").value = "";
    renderDonors(donors);
}

// Handle Donor Registration Form (Module 3)
document.getElementById("donorForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const newDonor = {
        name: document.getElementById("donorName").value.trim(),
        age: parseInt(document.getElementById("donorAge").value),
        bloodGroup: document.getElementById("donorBlood").value,
        city: document.getElementById("donorCity").value.trim(),
        phone: document.getElementById("donorPhone").value.trim(),
        status: document.getElementById("donorAvailability").value
    };

    donors.unshift(newDonor);
    renderDonors(donors);
    updateStats();
    this.reset();

    showToast(`Thank you, ${newDonor.name}! You are now registered as a donor.`);
    document.getElementById("find-donor").scrollIntoView({ behavior: "smooth" });
});

// Render Emergency Requests (Module 4)
function renderEmergencyRequests() {
    const emergencyList = document.getElementById("emergencyList");
    emergencyList.innerHTML = "";

    emergencyRequests.forEach(req => {
        const item = document.createElement("div");
        item.className = "emergency-card";
        item.innerHTML = `
            <div class="emergency-top">
                <span class="urgent-tag">URGENT • ${req.units} UNIT(S)</span>
                <span class="blood-badge">${req.bloodGroup}</span>
            </div>
            <h4>Patient: ${req.patient}</h4>
            <p>🏥 <strong>Hospital:</strong> ${req.hospital}</p>
            <p>📞 <strong>Attendant:</strong> +91 ${req.phone} • <small>${req.time}</small></p>
            <a href="tel:+91${req.phone}" class="btn btn-danger" style="margin-top: 0.7rem; padding: 0.4rem 1rem; font-size: 0.9rem;">Respond / Call</a>
        `;
        emergencyList.appendChild(item);
    });
}

// Handle Emergency Request Form
document.getElementById("emergencyForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const newRequest = {
        patient: document.getElementById("patientName").value.trim(),
        bloodGroup: document.getElementById("reqBloodGroup").value,
        hospital: document.getElementById("hospitalName").value.trim(),
        units: document.getElementById("unitsNeeded").value,
        phone: document.getElementById("attendantPhone").value.trim(),
        time: "Just now"
    };

    emergencyRequests.unshift(newRequest);
    renderEmergencyRequests();
    updateStats();
    this.reset();

    showToast("Emergency blood request broadcasted to donors!");
});

// Donor Eligibility Checker (Module 5)
function checkEligibility() {
    const age = parseInt(document.getElementById("checkAge").value);
    const weight = parseInt(document.getElementById("checkWeight").value);
    const lastDonation = document.getElementById("lastDonation").value;
    const healthStatus = document.getElementById("healthStatus").value;
    const resultBox = document.getElementById("eligibilityResult");

    if (!age || !weight) {
        resultBox.className = "result-box result-ineligible";
        resultBox.textContent = "Please enter both your age and weight to check eligibility.";
        return;
    }

    if (age < 18 || age > 65) {
        resultBox.className = "result-box result-ineligible";
        resultBox.textContent = "Not Eligible: Donors must be between 18 and 65 years of age.";
    } else if (weight < 45) {
        resultBox.className = "result-box result-ineligible";
        resultBox.textContent = "Not Eligible: Minimum body weight required for blood donation in India is 45 kg.";
    } else if (lastDonation === "less3") {
        resultBox.className = "result-box result-ineligible";
        resultBox.textContent = "Not Eligible Yet: Please wait at least 3 months (90 days) between donations.";
    } else if (healthStatus === "yes") {
        resultBox.className = "result-box result-ineligible";
        resultBox.textContent = "Not Eligible: Please wait until you have completely recovered before donating.";
    } else {
        resultBox.className = "result-box result-eligible";
        resultBox.textContent = "Congratulations! You meet the primary criteria to donate blood today.";
    }
}

// Initialize Page Data on Load
document.addEventListener("DOMContentLoaded", () => {
    renderDonors(donors);
    renderEmergencyRequests();
    updateStats();
});
