// JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
});

// NAVBAR
// Tax toggle button
let taxToggle = document.getElementById("switchCheckDefault");
const basePrices = document.querySelectorAll('.base-price');
const gstPrices = document.querySelectorAll('.gst-price');
const gstLabels = document.querySelectorAll('.gst-label');

taxToggle.addEventListener('click', () => {
  // Loop through all listings on the page
  for (let i = 0; i < basePrices.length; i++) {
    if (taxToggle.checked) {
      basePrices[i].style.display = 'none';
      gstPrices[i].style.display = 'inline';
      gstLabels[i].style.display = 'none';
    } else {
      basePrices[i].style.display = 'inline';
      gstPrices[i].style.display = 'none';
      gstLabels[i].style.display = 'inline';
    }
  }
});


// Search button
const searchBtn = document.getElementById("searchBtn");
const searchInp = document.getElementById("searchInput");
const searchContainer = document.getElementById("searchContainer");
const taxDiv = document.querySelector(".form-switch");

searchBtn.addEventListener('click', (event) => {
  event.stopPropagation();

  searchContainer.classList.toggle('active');
  if (searchContainer.classList.contains('active')) {
    searchInp.style.display = 'inline';
    searchBtn.style.display = 'none';
    taxDiv.style.display = 'none';
    setTimeout(() => {
      searchInp.focus();
    }, 50);
  } else {
    searchInp.style.display = 'none';
    searchBtn.style.display = 'inline';
    taxDiv.style.display = 'inline';
  }
});

searchInp.addEventListener('click', (event) => {
  event.stopPropagation();
});

document.addEventListener('click', () => {
  if (searchContainer.classList.contains('active')) {
    searchContainer.classList.remove('active');
    searchInp.style.display = 'none';
    searchBtn.style.display = 'inline';
    taxDiv.style.display = 'inline';
  } 
});