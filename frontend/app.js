/***************************************
 * GLOBAL ELEMENTS
 ***************************************/
document.addEventListener("DOMContentLoaded", () => {
  // =============================
  // SEARCH (HOSPITALS - BACKEND)
  // =============================
  const searchBtn = document.getElementById("citySearchBtn");
  const searchInput = document.getElementById("citySearchInput");
  const hospitalResults = document.getElementById("hospitalResults");

  if (searchBtn) {
    searchBtn.addEventListener("click", searchHospitals);
  }

  async function searchHospitals() {
    const city = searchInput.value.trim();

    if (!city) {
      alert("Please enter a city name");
      return;
    }

    hospitalResults.innerHTML =
      "<p style='grid-column:1/-1;text-align:center;'>Searching...</p>";

    try {
      const res = await fetch("http://127.0.0.1:8001/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city })
      });

      const data = await res.json();
      hospitalResults.innerHTML = "";

      if (
        !data.hospitals ||
        !data.hospitals.data ||
        data.hospitals.data.length === 0
      ) {
        hospitalResults.innerHTML =
          "<p style='grid-column:1/-1;text-align:center;'>No hospitals found</p>";
        return;
      }

      data.hospitals.data.forEach((h) => {
        hospitalResults.innerHTML += `
          <div class="hospital-card">
            <h3>${h.Hospital}</h3>
            <p><b>City:</b> ${h.City}</p>
            <p><b>State:</b> ${h.State}</p>
            <p><b>Type:</b> ${h.Type}</p>
          </div>
        `;
      });

    } catch (err) {
      console.error(err);
      hospitalResults.innerHTML =
        "<p style='grid-column:1/-1;text-align:center;color:red;'>Server error</p>";
    }
  }

  // =============================
  // DOCTORS (MOCK DATA)
  // =============================
  const doctorCards = document.getElementById("doctorCards");

  const doctorsData = [
    { name: "Dr. Sharma", city: "Jaipur", lat: 26.9124, lng: 75.7873 },
    { name: "Dr. Verma", city: "Jodhpur", lat: 26.2389, lng: 73.0243 },
    { name: "Dr. Khan", city: "Udaipur", lat: 24.5854, lng: 73.7125 },
    { name: "Dr. Singh", city: "Ajmer", lat: 26.4499, lng: 74.6399 },
    { name: "Dr. Mehta", city: "Kota", lat: 25.2138, lng: 75.8648 }
  ];

  function renderDoctors(list) {
    if (!doctorCards) return;

    doctorCards.innerHTML = "";

    if (list.length === 0) {
      doctorCards.innerHTML = "<p>No doctors found</p>";
      return;
    }

    list.forEach((doc) => {
      doctorCards.innerHTML += `
        <div class="card">
          <h3>${doc.name}</h3>
          <p><i class="fa fa-map-marker-alt"></i> ${doc.city}</p>
          <button class="btn-book">Book Appointment</button>
        </div>
      `;
    });
  }

  renderDoctors(doctorsData);

  // =============================
  // DOCTOR SEARCH
  // =============================
  window.handleSearch = function () {
    const input = document.getElementById("searchInput");
    if (!input) return;

    const query = input.value.toLowerCase();

    const filtered = doctorsData.filter(
      (doc) =>
        doc.name.toLowerCase().includes(query) ||
        doc.city.toLowerCase().includes(query)
    );

    renderDoctors(filtered);
  };

  // =============================
  // GEOLOCATION (NEARBY DOCTORS)
  // =============================
  window.getLocationDoctors = function () {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showNearbyDoctors, () =>
        alert("Location access denied")
      );
    } else {
      alert("Geolocation not supported");
    }
  };

  function showNearbyDoctors(position) {
    const userLat = position.coords.latitude;
    const userLng = position.coords.longitude;

    const nearby = doctorsData
      .map((doc) => ({
        ...doc,
        distance: getDistance(userLat, userLng, doc.lat, doc.lng)
      }))
      .filter((doc) => doc.distance <= 100);

    let html = "<h3>Nearby Doctors</h3>";

    if (nearby.length === 0) {
      html += "<p>No doctors found near your location</p>";
    } else {
      nearby.forEach((doc) => {
        html += `
          <div style="background:#fff;padding:10px;margin:8px 0;border-radius:8px;">
            <b>${doc.name}</b><br/>
            ${doc.city}<br/>
            Distance: ${doc.distance.toFixed(1)} km
          </div>
        `;
      });
    }

    const box = document.getElementById("locationResult");
    if (box) box.innerHTML = html;
  }

  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  // =============================
  // SLIDER
  // =============================
  let position = 0;

  window.slideLeft = function () {
    position += 240;
    if (position > 0) position = 0;
    document.getElementById("sliderTrack").style.transform =
      `translateX(${position}px)`;
  };

  window.slideRight = function () {
    const track = document.getElementById("sliderTrack");
    const maxScroll = -(track.scrollWidth - track.parentElement.offsetWidth);
    position -= 240;
    if (position < maxScroll) position = maxScroll;
    track.style.transform = `translateX(${position}px)`;
  };

  // =============================
  // NAVBAR SCROLL
  // =============================
  let lastScrollTop = 0;
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
      navbar?.classList.add("hide");
      navbar?.classList.remove("show");
    } else {
      navbar?.classList.remove("hide");
      navbar?.classList.add("show");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
});

