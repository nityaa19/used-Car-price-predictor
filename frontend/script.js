/* ================================
   BRAND → MODEL → ENGINE DATABASE
   (100+ Cars)
================================ */

const carData = {
  "Maruti Suzuki": {
    "Alto": 0.8,
    "Alto K10": 1.0,
    "Wagon R": 1.0,
    "Swift": 1.2,
    "Dzire": 1.2,
    "Baleno": 1.2,
    "Celerio": 1.0,
    "Ertiga": 1.5,
    "Brezza": 1.5,
    "Zen Estilo": 1.0
  },
  "Hyundai": {
    "i10": 1.2,
    "i20": 1.2,
    "Grand i10": 1.2,
    "Verna": 1.5,
    "Creta": 1.5,
    "Venue": 1.2,
    "Elantra": 2.0,
    "Santro": 1.1,
    "Aura": 1.2,
    "Tucson": 2.0
  },
  "Honda": {
    "City": 1.5,
    "Amaze": 1.2,
    "Jazz": 1.2,
    "Civic": 2.0,
    "CR-V": 2.0,
    "WR-V": 1.5
  },
  "Toyota": {
    "Innova": 2.4,
    "Innova Crysta": 2.4,
    "Fortuner": 2.8,
    "Glanza": 1.2,
    "Etios": 1.5,
    "Corolla Altis": 1.8
  },
  "Tata": {
    "Nexon": 1.5,
    "Harrier": 2.0,
    "Safari": 2.0,
    "Tiago": 1.2,
    "Tigor": 1.2,
    "Altroz": 1.2,
    "Punch": 1.2
  },
  "Mahindra": {
    "Scorpio": 2.2,
    "XUV500": 2.2,
    "XUV700": 2.0,
    "Bolero": 1.5,
    "Thar": 2.0,
    "KUV100": 1.2
  },
  "Kia": {
    "Seltos": 1.5,
    "Sonet": 1.2,
    "Carens": 1.5
  },
  "Volkswagen": {
    "Polo": 1.0,
    "Vento": 1.5,
    "Taigun": 1.5
  },
  "Skoda": {
    "Rapid": 1.5,
    "Slavia": 1.5,
    "Kushaq": 1.5,
    "Octavia": 2.0
  },
  "Ford": {
    "EcoSport": 1.5,
    "Endeavour": 2.2,
    "Figo": 1.2,
    "Aspire": 1.2
  }
};

/* ================================
   INITIAL LOAD
================================ */
window.onload = function () {
  const brandSelect = document.getElementById("brand");
  for (let brand in carData) {
    let option = document.createElement("option");
    option.value = brand;
    option.text = brand;
    brandSelect.appendChild(option);
  }
};

/* ================================
   UPDATE MODEL LIST
================================ */
function updateModels() {
  const brand = document.getElementById("brand").value;
  const modelSelect = document.getElementById("model");
  modelSelect.innerHTML = '<option value="">Select Model</option>';

  if (brand && carData[brand]) {
    for (let model in carData[brand]) {
      let option = document.createElement("option");
      option.value = model;
      option.text = model;
      modelSelect.appendChild(option);
    }
  }

  document.getElementById("engine").value = "";
}

/* ================================
   AUTO SET ENGINE SIZE
================================ */
function updateEngine() {
  const brand = document.getElementById("brand").value;
  const model = document.getElementById("model").value;

  if (brand && model) {
    document.getElementById("engine").value = carData[brand][model];
  }
}

/* ================================
   PREDICTION
================================ */
function predictPrice() {

  const year = Number(document.getElementById("year").value);
  const kms = Number(document.getElementById("mileage").value);

  if (!year || year < 1990 || year > new Date().getFullYear()) {
    alert("Enter valid year");
    return;
  }

  if (kms < 0 || kms > 300000) {
    alert("Enter realistic kilometers driven");
    return;
  }

  const data = {
    "Brand": document.getElementById("brand").value,
    "model": document.getElementById("model").value,
    "Year": year,
    "kmDriven": kms,
    "Transmission": document.getElementById("transmission").value,
    "Owner": document.getElementById("owner").value,
    "FuelType": document.getElementById("fuel").value
  };

  const output = document.getElementById("output");
  output.classList.remove("hidden");
  output.innerText = "⏳ Predicting price...";

  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(result => {
    const price = Number(result.predicted_price).toLocaleString("en-IN");
    output.innerText = `💰 Estimated Price: ₹ ${price}`;
  })
  .catch(() => {
    output.innerText = "❌ Unable to connect to server";
  });
}
