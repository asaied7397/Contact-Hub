var addContactModal = document.getElementById("addContactModel");
var addContactButton = document.getElementById("addContactBtn");
var closeBtn = document.querySelector(".btn-close");
var cancelBtn = document.getElementById("cancel");
var formElement = document.getElementById("contactForm");
var contactListContainer = document.getElementById("contactlistcont");
var searchContacts = document.getElementById("searchcontacts");
var favContacts = document.getElementById("favcontacts");
var allContacts = document.getElementById("allcontacts");
var emergencyContacts = document.getElementById("emergencycontacts");
var statsTotal = document.getElementById("statsTotal");
var statsFavorites = document.getElementById("statsFavs");
var statsEmergency = document.getElementById("statsEmerg");
var favoriteSidebarList = document.getElementById("favplace");
var emergencySidebarList = document.getElementById("emegencyplace");
var inputFullName = document.querySelector('[name="fullName"]');
var inputPhoneNumber = document.querySelector('[name="phoneNumber"]');
var inputEmailAddress = document.querySelector('[name="emailAddress"]');
var inputAddress = document.querySelector('[name="address"]');
var selectGroup = document.querySelector('[name="group"]');
var inputNotes = document.querySelector('[name="notes"]');
var checkFavorite = document.querySelector('[name="isFavorite"]');
var checkEmergency = document.querySelector('[name="isEmergency"]');
var contactsArray = [];
const regexPatterns = {
  fullName: /^[a-zA-Z\u0600-\u06FF\s.'-]{2,}$/,
  phoneNumber: /^\+?[0-9\s-]{10,15}$/,
  emailAddress: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};
let isEditing = false;
let currentContactId = null;

function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) {
    alert("الرجاء التحقق من البيانات المدخلة.");
    return;
  }

  const submittedContact = {
    id: isEditing ? currentContactId : Date.now().toString(),
    fullName: inputFullName.value.trim(),
    phoneNumber: inputPhoneNumber.value.trim(),
    emailAddress: inputEmailAddress.value.trim(),
    address: inputAddress.value.trim(),
    group: selectGroup.value,
    notes: inputNotes.value.trim(),
    isFavorite: checkFavorite.checked,
    isEmergency: checkEmergency.checked,
  };

  if (isEditing) {
    const index = contactsArray.findIndex((c) => c.id === currentContactId);
    if (index !== -1) {
      contactsArray[index] = submittedContact;
    }
  } else {
    contactsArray.push(submittedContact);
  }

  saveContacts();
  renderAll();
  hideModal();
}

function loadContacts() {
  var data = localStorage.getItem("contactHub_data");
  contactsArray = data ? JSON.parse(data) : [];
}

function saveContacts() {
  localStorage.setItem("contactHub_data", JSON.stringify(contactsArray));
}

function showModal() {
  addContactModel.classList.replace("d-none", "d-flex");
}

function hideModal() {
  addContactModel.classList.replace("d-flex", "d-none");
  clearForm();
  isEditing = false;
  currentContactId = null;
}

function clearForm() {
  formElement.reset();
}

function validateForm() {
  let isValid = true;
  const toggleError = (element, condition) => {
    if (condition) {
      element.style.border = "1px solid red";
    } else {
      element.style.border = "";
    }
  };
  const nameValue = inputFullName.value.trim();
  const nameValid = regexPatterns.fullName.test(nameValue);
  if (nameValue === "" || !nameValid) {
    toggleError(inputFullName, true);
    isValid = false;
  } else {
    toggleError(inputFullName, false);
  }
  const phoneValue = inputPhoneNumber.value.trim();
  const phoneValid = regexPatterns.phoneNumber.test(phoneValue);
  if (phoneValue === "" || !phoneValid) {
    toggleError(inputPhoneNumber, true);
    isValid = false;
  } else {
    toggleError(inputPhoneNumber, false);
  }
  const emailValue = inputEmailAddress.value.trim();
  if (emailValue !== "") {
    const emailValid = regexPatterns.emailAddress.test(emailValue);
    if (!emailValid) {
      toggleError(inputEmailAddress, true);
      isValid = false;
    } else {
      toggleError(inputEmailAddress, false);
    }
  } else {
    toggleError(inputEmailAddress, false);
  }
  return isValid;
}

function createContactCardHTML(contact) {
  var favoriteIconClass = contact.isFavorite
    ? "fa-solid text-warning p-1"
    : "fa-regular text-muted p-1";

  var emergencyIconClass = contact.isEmergency
    ? "fa-solid text-danger  p-1"
    : "fa-regular text-muted p-1";

  const avatarLetter = contact.fullName.charAt(0).toUpperCase();

  return `
        <div class="card contact-card col-md-5 mb-3 p-3 shadow-sm border-0" data-id="${
          contact.id
        }">
            <div class="d-flex mb-2">
                <div class="avatar-sm me-3 bg-primary p-3 fs-5 fw-bold rounded-3 text-white">
                    ${avatarLetter}
                </div>
                <div class="text-start">
                    <h6 class="mb-0 fw-bold">${contact.fullName}</h6>
                    <div class="d-flex align-items-center my-1">
                      <i class="fa-solid fa-phone me-2 text-primary bg-primary-subtle p-1 rounded-1 d-flex justify-content-center align-items-center"></i>
                      <p class="text-muted small mb-0">${
                        contact.phoneNumber
                      }</p>
                    </div>
                </div>
            </div>
            <div class="d-flex align-items-center mb-1">
                <i class="fas fa-envelope me-2 text-warning bg-warning-subtle p-1 rounded-1 d-flex justify-content-center align-items-center"></i>
                <p class="text-muted text-start small mb-0">${
                  contact.emailAddress || " "
                }</p>
            </div>
            <div class="d-flex align-items-center mb-1">
                <i class="fas fa-location-dot me-2 text-success bg-success-subtle p-1 rounded-1 d-flex justify-content-center align-items-center"></i>
                <p class="text-muted text-start small mb-0">${
                  contact.address || " "
                }</p>
            </div>
            <div class=" text-start">
              <span class="badge bg-info-subtle text-info fw-semibold">${
                contact.group
              }</span>  
            </div>
            <div class="mt-2 border-top pt-2 mt-2 d-flex justify-content-between align-items-center">
            <div class="d-flex justify-content-start gap-3">
              <i href="../index.html" style="cursor: pointer;" class="fas p-1 rounded-1 fa-phone text-success bg-success-subtle d-flex  justify-content-center align-items-center"></i>
              <i href="../index.html" style="cursor: pointer;" class="fas p-1 rounded-1 fa-envelope text-warning bg-warning-subtle d-flex  justify-content-center align-items-center"></i>
            </div>
            <div class="d-flex justify-content-end gap-3 ">
                <i class="${favoriteIconClass} fa-star" data-action="toggle-fav" data-id="${
    contact.id
  }" style="cursor: pointer;"></i>
  <i class="${emergencyIconClass} fa-heart" data-action="toggle-emer" data-id="${
    contact.id
  }" style="cursor: pointer;"></i>
  <i class="fa-solid fa-pen-to-square text-muted action-icon p-1" 
                   data-action="edit" 
                   data-id="${contact.id}"
                   title="Edit" style="cursor: pointer;"></i>
                <i class="fa-solid fa-trash-can text-danger p-1" data-action="delete" data-id="${
                  contact.id
                }" style="cursor: pointer;"></i>
                </div></div>
        </div>
    `;
}

function renderContactList() {
  contactListContainer.innerHTML = "";

  if (contactsArray.length === 0) {
    contactListContainer.innerHTML = `
        <div class="mb-3 text-muted opacity-25">
          <i class="fa-solid fa-address-card" style="font-size: 4rem"></i>
        </div>
        <h5 class="fw-bold text-muted">No contacts found</h5>
        <p class="text-muted small">Click "Add Contact" to get started</p>
    `;
  }

  contactsArray.forEach((contact) => {
    contactListContainer.innerHTML += createContactCardHTML(contact);
  });
}

function renderContactListSearch(filteredContacts) {
  contactListContainer.innerHTML = "";

  if (filteredContacts.length === 0) {
    contactListContainer.innerHTML = `
        <div class="text-center">     
          <div class="mb-3 text-muted opacity-25">
            <i class="fa-solid fa-address-card" style="font-size: 4rem"></i>
          </div>
          <h5 class="fw-bold text-muted">No contacts found</h5>
          <p class="text-muted small">Click "Add Contact" to get started</p>
        </div>`;
  }

  filteredContacts.forEach((contact) => {
    contactListContainer.innerHTML += createContactCardHTML(contact);
  });
}

function renderStats() {
  const totalCount = contactsArray.length;
  const favoriteCount = contactsArray.filter((c) => c.isFavorite).length;
  const emergencyCount = contactsArray.filter((c) => c.isEmergency).length;

  statsTotal.innerHTML = totalCount;
  statsFavorites.innerHTML = favoriteCount;
  statsEmergency.innerHTML = emergencyCount;
}

function renderAll() {
  renderContactList();
  renderSidebar();
  renderStats();
}

function handleDeleteContact(id) {
  contactsArray = contactsArray.filter((contact) => contact.id !== id);

  saveContacts();
  renderAll();
}

function handleToggleFavorite(id) {
  const contact = contactsArray.find((c) => c.id === id);
  if (contact) {
    contact.isFavorite = !contact.isFavorite;
  }

  saveContacts();
  renderAll();
}

function handleToggleEmergency(id) {
  const contact = contactsArray.find((c) => c.id === id);
  if (contact) {
    contact.isEmergency = !contact.isEmergency;
  }

  saveContacts();
  renderAll();
}

function setupEventListeners() {
  addContactButton.addEventListener("click", showModal);

  closeBtn.addEventListener("click", () => {
    addContactModel.classList.replace("d-flex", "d-none");
    formElement.reset();
    modalTitle.textContent = "Add New Contact";
  });

  cancelBtn.addEventListener("click", () => {
    addContactModel.classList.replace("d-flex", "d-none");
    formElement.reset();
    modalTitle.textContent = "Add New Contact";
  });

  addContactModel.addEventListener("click", (e) => {
    if (e.target === addContactModel) {
      addContactModel.classList.replace("d-flex", "d-none");
    }
  });

  formElement.addEventListener("submit", handleFormSubmit);

  contactListContainer.addEventListener("click", (e) => {
    const action = e.target.getAttribute("data-action");
    const id = e.target.getAttribute("data-id");

    if (action === "delete") {
      if (confirm("هل أنت متأكد من الحذف؟")) {
        handleDeleteContact(id);
      }
    } else if (action === "toggle-fav") {
      handleToggleFavorite(id);
    } else if (action === "toggle-emer") {
      handleToggleEmergency(id);
    } else if (action === "edit") {
      editContact(id);
    }
  });

  searchContacts.addEventListener("input", handleSearch);
}

function initializeApp() {
  loadContacts();
  renderAll();
  setupEventListeners();
}

function createSidebarItemHTML(contact) {
  const iconClass = contact.isEmergency
    ? "fa-solid fa-phone text-danger bg-danger-subtle p-1 rounded-1"
    : "fa-solid fa-phone text-success bg-success-subtle p-1 rounded-1";

  const avatarLetter = contact.fullName.charAt(0).toUpperCase();

  return `
        <div class="d-flex align-items-center justify-content-between bg-secondary-subtle rounded-2 p-2 border-bottom sidebar-item" data-id="${contact.id}">
            <div class="d-flex align-items-center">
                <div class="avatar-sm-sidebar me-4 bg-primary text-white">
                    ${avatarLetter}
                </div>
                <div>
                    <span class="fw-medium small text-black d-block m-0">${contact.fullName}</span>
                    <span class="text-muted x-small m-0">${contact.phoneNumber}</span>
                </div>
            </div>
            <i class="${iconClass} d-flex justify-content-center align-items-center" style="cursor: pointer;"></i>
        </div>
    `;
}

function renderSidebar() {
  const favorites = contactsArray.filter((c) => c.isFavorite);
  const emergency = contactsArray.filter((c) => c.isEmergency);

  if (favoriteSidebarList) {
    if (favorites.length === 0) {
      favoriteSidebarList.innerHTML = `
        <div class="text-center py-4 text-muted bg-light rounded-3">
          <small>No favorites yet</small>
        </div>`;
    } else {
      favoriteSidebarList.innerHTML = "";
      favorites.slice(0, 3).forEach((contact) => {
        favoriteSidebarList.innerHTML += createSidebarItemHTML(contact);
      });
    }
  }

  if (emergencySidebarList) {
    if (emergency.length === 0) {
      emergencySidebarList.innerHTML = `
        <div class="text-center py-4 text-muted bg-light rounded-3">
          <small>No emergency contacts</small>
        </div>
      `;
    } else {
      emergencySidebarList.innerHTML = "";
      emergency.slice(0, 3).forEach((contact) => {
        emergencySidebarList.innerHTML += createSidebarItemHTML(contact);
      });
    }
  }
}

function handleSearch() {
  const searchTerm = searchContacts.value.toLowerCase().trim();

  if (!searchTerm) {
    renderContactList(contactsArray);
  }

  const filteredContacts = contactsArray.filter(
    (contact) =>
      contact.fullName.toLowerCase().includes(searchTerm) ||
      contact.phoneNumber.includes(searchTerm) ||
      contact.emailAddress.toLowerCase().includes(searchTerm)
  );
  renderContactListSearch(filteredContacts);
}

function editContact(id) {
  const contactToEdit = contactsArray.find((c) => c.id === id);
  if (!contactToEdit) {
    console.error(`Contact with ID ${id} not found.`);
    return;
  }
  isEditing = true;
  currentContactId = id;
  if (modalTitle) {
    modalTitle.textContent = "Edit Contact";
  }

  inputFullName.value = contactToEdit.fullName;
  inputPhoneNumber.value = contactToEdit.phoneNumber;
  inputEmailAddress.value = contactToEdit.emailAddress;
  inputAddress.value = contactToEdit.address;
  selectGroup.value = contactToEdit.group;
  inputNotes.value = contactToEdit.notes;
  checkFavorite.checked = contactToEdit.isFavorite;
  checkEmergency.checked = contactToEdit.isEmergency;
  showModal();
}

window.onload = initializeApp;
