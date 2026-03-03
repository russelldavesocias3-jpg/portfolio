// Dark/Light mode toggle
const modeBtn = document.getElementById('mode-toggle');
modeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    document.body.classList.toggle('dark-mode');
});

// Project modal
const projects = document.querySelectorAll('.project');
const modal = document.getElementById('project-modal');
const modalMedia = document.getElementById('modal-media');
const modalDesc = document.getElementById('modal-desc');
const closeBtn = document.querySelector('.close');

// Full screen zoom overlay
const zoomOverlay = document.getElementById('zoom-overlay');
const zoomImg = zoomOverlay.querySelector('img');

projects.forEach(project => {
    project.addEventListener('click', () => {
        const type = project.dataset.type;
        const desc = project.dataset.desc;

        if(type === "image") {
            const src = project.dataset.src;
            modalMedia.innerHTML = `<img src="${src}" alt="Project Image">`;
        } else if(type === "video") {
            const src = project.dataset.src;
            modalMedia.innerHTML = `<video controls><source src="${src}" type="video/mp4"></video>`;
        } else if(type === "multiple") {
            const images = JSON.parse(project.dataset.src);
            modalMedia.innerHTML = `<div class="multiple-images">` +
                images.map(src => `<img src="${src}" alt="Project Image">`).join("") +
                `</div>`;
        }

        modalDesc.textContent = desc;
        modal.style.display = 'flex';
    });
});

// Click-to-zoom inside modal
modalMedia.addEventListener('click', (e) => {
    if(e.target.tagName === 'IMG') {
        zoomImg.src = e.target.src;
        zoomOverlay.classList.add('active');
    }
});

// Close zoom overlay
zoomOverlay.addEventListener('click', () => {
    zoomOverlay.classList.remove('active');
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
    if(e.target === modal) {
        modal.style.display = 'none';
    }
});