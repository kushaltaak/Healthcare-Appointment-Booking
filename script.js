const doctors = [
  { name: "Dr. Arjun Mehta", specialization: "Cardiology", image: "https://randomuser.me/api/portraits/men/10.jpg", experience: "10 years", location: "Mumbai" },
  { name: "Dr. Neha Sharma", specialization: "Neurology", image: "https://randomuser.me/api/portraits/women/21.jpg", experience: "8 years", location: "Delhi" },
  { name: "Dr. Rakesh Singh", specialization: "Pediatrics", image: "https://randomuser.me/api/portraits/men/32.jpg", experience: "12 years", location: "Bangalore" },
  { name: "Dr. Priya Nair", specialization: "Orthopedics", image: "https://randomuser.me/api/portraits/women/43.jpg", experience: "9 years", location: "Chennai" },
  { name: "Dr. Kavita Verma", specialization: "Dentist", image: "https://randomuser.me/api/portraits/women/54.jpg", experience: "7 years", location: "Pune" },
  { name: "Dr. Mohan Yadav", specialization: "Dermatology", image: "https://randomuser.me/api/portraits/men/65.jpg", experience: "11 years", location: "Hyderabad" },
  { name: "Dr. Swati Bansal", specialization: "Gynecology", image: "https://randomuser.me/api/portraits/women/76.jpg", experience: "10 years", location: "Kolkata" },
  { name: "Dr. Vivek Kapoor", specialization: "Psychiatry", image: "https://randomuser.me/api/portraits/men/87.jpg", experience: "8 years", location: "Jaipur" },
  { name: "Dr. Seema Rathi", specialization: "ENT", image: "https://randomuser.me/api/portraits/women/18.jpg", experience: "9 years", location: "Lucknow" },
  { name: "Dr. Pankaj Yadav", specialization: "General Physician", image: "https://randomuser.me/api/portraits/men/29.jpg", experience: "15 years", location: "Ahmedabad" },
  { name: "Dr. Ritu Saini", specialization: "Ophthalmology", image: "https://randomuser.me/api/portraits/women/30.jpg", experience: "12 years", location: "Indore" },
  { name: "Dr. Sanjay Malhotra", specialization: "Oncology", image: "https://randomuser.me/api/portraits/men/41.jpg", experience: "14 years", location: "Bhopal" },
  { name: "Dr. Alok Kumar", specialization: "Physiotherapy", image: "https://randomuser.me/api/portraits/men/52.jpg", experience: "9 years", location: "Noida" },
  { name: "Dr. Jyoti Chawla", specialization: "Endocrinology", image: "https://randomuser.me/api/portraits/women/63.jpg", experience: "11 years", location: "Chandigarh" },
  { name: "Dr. Ramesh Patel", specialization: "Urology", image: "https://randomuser.me/api/portraits/men/74.jpg", experience: "10 years", location: "Surat" }
];



const doctorList = document.getElementById("doctorList");
const searchBar = document.getElementById("searchBar");
const filterSpecialization = document.getElementById("filterSpecialization");
const bookingModal = document.getElementById("bookingModal");
const doctorName = document.getElementById("doctorName");
const bookingForm = document.getElementById("bookingForm");
const appointmentHistory = document.getElementById("appointmentHistory");
const closeModalBtn = document.getElementById("closeModal");
const darkModeToggle = document.getElementById("darkModeToggle");

let selectedDoctor = null;

// Render doctors
function renderDoctors(filter = "all", search = "") {
  doctorList.innerHTML = "";
  doctors
    .filter(doc => filter === "all" || doc.specialization === filter)
    .filter(doc => doc.name.toLowerCase().includes(search.toLowerCase()))
    .forEach(doc => {
      const card = document.createElement("div");
      card.className = "doctor-card";
      card.innerHTML = `
        <img src="${doc.image}" alt="${doc.name}">
        <h3>${doc.name}</h3>
        <p><strong>Specialization:</strong> ${doc.specialization}</p>
        <p><strong>Experience:</strong> ${doc.experience}</p>
        <p><strong>Location:</strong> ${doc.location}</p>
        <button onclick="openModal('${doc.name}','${doc.specialization}')">Book Appointment</button>
      `;
      doctorList.appendChild(card);
    });
}

// Modal
function openModal(name, spec) {
  selectedDoctor = { name, spec };
  doctorName.innerText = `Book Appointment with ${name} (${spec})`;
  bookingModal.style.display = "flex";
}
function closeModal() {
  bookingModal.style.display = "none";
}

// Form submit
bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  const patientName = document.getElementById("patientName").value;
  const patientEmail = document.getElementById("patientEmail").value;
  const patientPhone = document.getElementById("patientPhone").value;
  const appointmentDate = document.getElementById("appointmentDate").value;
  const appointmentTime = document.getElementById("appointmentTime").value;

  const appointment = {
    doctor: selectedDoctor.name,
    specialization: selectedDoctor.spec,
    patientName,
    patientEmail,
    patientPhone,
    appointmentDate,
    appointmentTime
  };

  saveAppointment(appointment);
  displayAppointments();
  bookingForm.reset();
  closeModal();
});

// Save & display appointments
function saveAppointment(app) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push(app);
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function displayAppointments() {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointmentHistory.innerHTML = "";

  appointments.forEach((app, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${app.appointmentDate} - ${app.appointmentTime} | ${app.doctor} (${app.specialization}) for ${app.patientName}
      <button class="deleteBtn" onclick="deleteAppointment(${index})">❌ Remove</button>
    `;
    appointmentHistory.appendChild(li);
  });
}

function deleteAppointment(index) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.splice(index, 1);
  localStorage.setItem("appointments", JSON.stringify(appointments));
  displayAppointments();
}

// Event listeners
searchBar.addEventListener("input", () => renderDoctors(filterSpecialization.value, searchBar.value));
filterSpecialization.addEventListener("change", () => renderDoctors(filterSpecialization.value, searchBar.value));
closeModalBtn.addEventListener("click", closeModal);
darkModeToggle.addEventListener("click", () => document.body.classList.toggle("dark-mode"));

// Initial render
renderDoctors();
displayAppointments();
