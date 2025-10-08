//Input Elements
const totalRoomsAvailableElem = document.getElementById("totalRoomsAvailable");
const roomsSoldElem = document.getElementById("roomsSold");
const totalRevenueElem = document.getElementById("totalRevenue");

// Output Elements
const occupancyElem = document.getElementById("occupancy");
const averageDailyRateElem = document.getElementById("ADR");
const revPARElem = document.getElementById("revPAR");

let data = {
  _totalRoomsAvailable: 0,
  _roomsSold: 0,
  _totalRevenue: 0,
};

Object.defineProperties(data, {
  totalRoomsAvailable: {
    get: function() {
      return this._totalRoomsAvailable;
    },
    set: function(value) {
      this._totalRoomsAvailable = value;
      this.updateProperties()
    }
  },
  roomsSold: {
    get: function() {
      return this._roomsSold;
    },
    set: function(value) {
      this._roomsSold = value;
      this.updateProperties()
    }
  },
  totalRevenue: {
    get: function() {
      return this._totalRevenue;
    },
    set: function(value) {
      this._totalRevenue = value;
      this.updateProperties()
    }
  },
});

const calculateOccupancy = function() {
  // Calculate Occupancy
  const occupancy = (data.roomsSold / data.totalRoomsAvailable) * 100;
  if (isNaN(occupancy) || !isFinite(occupancy)) {
    occupancyElem.textContent = "Occupancy: 0%";
  } else {
    occupancyElem.textContent = "Occupancy: " + occupancy.toFixed(2) + "%";
  }
}

const calculateADR = function() {
  // Calculate ADR
  const adr = data.totalRevenue / data.roomsSold;
  if (isNaN(adr) || !isFinite(adr)) {
    averageDailyRateElem.textContent = "Average Daily Rate (ADR): $0.00";
  } else {
    averageDailyRateElem.textContent = "Average Daily Rate (ADR): " + adr.toLocaleString('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 2});
  }
}

const calculateRevPAR = function() {
  // Calculate RevPAR
  const revPAR = data.totalRevenue / data.totalRoomsAvailable;
  if (isNaN(revPAR) || !isFinite(revPAR)) {
    revPARElem.textContent = "Revenue per Available Room (RevPAR): $0.00";
  } else {
    revPARElem.textContent = "Revenue per Available Room (RevPAR): " + revPAR.toLocaleString('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 2});
  }
}

data.updateProperties = function() {
  calculateOccupancy()
  calculateADR()
  calculateRevPAR()
}

// Event listeners for input fields
totalRoomsAvailableElem.addEventListener("input", function(event) {
  data.totalRoomsAvailable = parseInt(event.target.value) || 0;
});
roomsSoldElem.addEventListener("input", function(event) {
  data.roomsSold = parseInt(event.target.value) || 0;
});
totalRevenueElem.addEventListener("input", function(event) {
  data.totalRevenue = parseFloat(event.target.value).toFixed(2) || 0.00;
});
totalRevenueElem.addEventListener("change", function(event) {
  totalRevenueElem.value = parseFloat(event.target.value).toFixed(2) || 0.00;
});

occupancyElem.textContent = "Occupancy: 0%";
averageDailyRateElem.textContent = "Average Daily Rate (ADR): $0.00";
revPARElem.textContent = "Revenue per Available Room (RevPAR): $0.00";
