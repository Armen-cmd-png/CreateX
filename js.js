const burgerBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

burgerBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  
  burgerBtn.innerHTML = nav.classList.contains("active")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

const signInModal = document.getElementById('signIn');
const signUpModal = document.getElementById('signUp');

const loginLink = document.querySelector('.login a[href="#login"]');
const registerLink = document.querySelector('.login a[href="#register"]');

const closeSignIn = document.getElementById('closeSignIn');
const closeSignUp = document.getElementById('closeSignUp');

const switchToSignUp = document.getElementById('switchToSignUp');
const switchToSignIn = document.getElementById('switchToSignIn');

function openModal(modal) {
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 
  }
}

function closeModal(modal) {
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; 
  }
}

if (loginLink) {
  loginLink.addEventListener('click', function(e) {
    e.preventDefault();
    openModal(signInModal);
  });
}

if (registerLink) {
  registerLink.addEventListener('click', function(e) {
    e.preventDefault();
    openModal(signUpModal);
  });
}

if (closeSignIn) {
  closeSignIn.addEventListener('click', function() {
    closeModal(signInModal);
  });
}

if (closeSignUp) {
  closeSignUp.addEventListener('click', function() {
    closeModal(signUpModal);
  });
}

if (switchToSignUp) {
  switchToSignUp.addEventListener('click', function(e) {
    e.preventDefault();
    closeModal(signInModal);
    openModal(signUpModal);
  });
}

if (switchToSignIn) {
  switchToSignIn.addEventListener('click', function(e) {
    e.preventDefault();
    closeModal(signUpModal);
    openModal(signInModal);
  });
}

window.addEventListener('click', function(e) {
  if (e.target === signInModal) {
    closeModal(signInModal);
  }
  if (e.target === signUpModal) {
    closeModal(signUpModal);
  }
});

const passwordToggles = document.querySelectorAll('.password-toggle');
passwordToggles.forEach(toggle => {
  toggle.addEventListener('click', function() {
    const input = this.parentElement.querySelector('input');
    if (input.type === 'password') {
      input.type = 'text';
      this.innerHTML = '<i class="fa-regular fa-eye-slash"></i>';
    } else {
      input.type = 'password';
      this.innerHTML = '<i class="fa-regular fa-eye"></i>';
    }
  });
});

const forms = document.querySelectorAll('.modal-content form');
forms.forEach(form => {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const inputs = this.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = '#FF3F3A';
      } else {
        input.style.borderColor = '#D7DADD';
      }
    });
    
    if (this.closest('#signUp')) {
      const password = this.querySelector('input[type="password"]');
      const confirmPassword = this.querySelectorAll('input[type="password"]')[1];
      
      if (password && confirmPassword && password.value !== confirmPassword.value) {
        isValid = false;
        password.style.borderColor = '#FF3F3A';
        confirmPassword.style.borderColor = '#FF3F3A';
        alert('Passwords do not match!');
      }
    }
    
    if (isValid) {
      const submitBtn = this.querySelector('.submit-btn');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Processing...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        alert('Form submitted successfully!');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        closeModal(this.closest('.modal'));
      }, 1500);
    }
  });
});

const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    if (nav.classList.contains('active')) {
      nav.classList.remove('active');
      burgerBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
});


const slides = document.querySelector('.slides');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const slideItems = slides.querySelectorAll('.slide');
let currentIndex = 0;

nextBtn.addEventListener('click', () => {
    if (currentIndex < slideItems.length - 1) {
        currentIndex++;
        updateSlider();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

function updateSlider() {
    const slideWidth = slideItems[0].offsetWidth + 15;
    slides.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
}