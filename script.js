/* ========================================================
   EASY DATA UPDATE SECTION (Yahan Nayi Data Add Karo)
======================================================== */

// 1. ADD YOUR GALLERY IMAGES HERE
const galleryData = [
    "a.jpeg",
    "b.jpeg",
    "c.jpeg",
    "d.jpeg",
    "e.jpeg",
    "f.jpeg",
    "g.jpeg",
    "i.jpeg",
    "j.jpeg",
    "k.jpeg",
    "l.jpeg",
    "m.jpeg",
    "n.jpeg",     
    "o.jpeg",
    "p.jpeg",
    "q.jpeg",
    "r.jpeg",
    "s.jpeg",
    "t.jpeg",  
];

// 2. ADD YOUR YOUTUBE/TIKTOK EMBED LINKS & TITLES HERE
const videoData = [
    {
        title: "Watercolor Landscape Painting Process",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
        title: "Calligraphy Practice Session",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
];

/* ========================================================
   AUTOMATIC SCRIPT LOGIC (Visual Functionality)
======================================================== */

// Render Gallery Items Dynamically into HTML
const galleryContainer = document.getElementById('gallery-container');
galleryData.forEach(url => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.innerHTML = `
        <img src="${url}" alt="Artwork">
        <div class="gallery-overlay"><div class="fas fa-search-plus"></div></div>
    `;
    item.addEventListener('click', () => openLightbox(url));
    galleryContainer.appendChild(item);
});

// Render Video Items Dynamically into HTML
const videoContainer = document.getElementById('video-container');
videoData.forEach(video => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
        <div class="video-wrapper">
            <iframe src="${video.embedUrl}" allowfullscreen></iframe>
        </div>
        <div class="video-info">
            <h3>${video.title}</h3>
        </div>
    `;
    videoContainer.appendChild(card);
});

// Lightbox Image Zoom Logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(url) {
    lightboxImg.src = url;
    lightbox.classList.add('active');
}

lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (e) => {
    if(e.target !== lightboxImg) lightbox.classList.remove('active');
});

// Dark Mode Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

// Mobile Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close Mobile Menu on Click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
});