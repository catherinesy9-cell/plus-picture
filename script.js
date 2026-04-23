
const uploadInput = document.getElementById('template-upload');
const previewArea = document.getElementById('template-preview');

uploadInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function(event) {
        const img = new Image();
        img.src = event.target.result;
        img.style.width = "100%";
        previewArea.innerHTML = '';
        previewArea.appendChild(img);
    };
    reader.readAsDataURL(file);
});

const generateButton = document.getElementById('generate-button');
generateButton.addEventListener('click', () => {
    const title = document.getElementById('event-title').value;
    const date = document.getElementById('event-date').value;
    const description = document.getElementById('event-description').value;
    const brandColor = document.getElementById('brand-color').value;

    const textOverlay = document.createElement('div');
    textOverlay.style.position = 'absolute';
    textOverlay.style.top = '50px';
    textOverlay.style.left = '20px';
    textOverlay.style.color = brandColor;
    textOverlay.style.fontSize = '24px';
    textOverlay.innerHTML = `${title} - ${date} <br> ${description}`;

    previewArea.appendChild(textOverlay);
});
