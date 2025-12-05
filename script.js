// Fungsi untuk membuka Tab
function openTab(tabName) {
    // 1. Matikan semua tab dan konten
    const contents = document.querySelectorAll('.content-section');
    const tabs = document.querySelectorAll('.file');
    const headerTabs = document.querySelectorAll('.tab');
    
    contents.forEach(c => c.classList.remove('active'));
    tabs.forEach(t => t.classList.remove('active'));
    headerTabs.forEach(h => h.classList.remove('active'));

    // 2. Aktifkan tab yang dipilih
    document.getElementById(tabName).classList.add('active');
    
    // Highlight di sidebar
    const activeFile = Array.from(tabs).find(t => t.innerText.includes(tabName));
    if(activeFile) activeFile.classList.add('active');

    // Ubah Header Tab & Breadcrumbs
    const headerTab = document.getElementById('tab-home'); 
    // Dalam implementasi nyata, kita bisa membuat dynamic tab. 
    // Disini kita ubah saja teks tab utama agar simpel.
    
    let extension = 'jsx';
    let iconClass = 'fab fa-react react-icon';

    if(tabName === 'about') { extension = 'json'; iconClass = 'fas fa-brackets-curly json-icon'; }
    if(tabName === 'projects') { extension = 'js'; iconClass = 'fab fa-js js-icon'; }
    if(tabName === 'contact') { extension = 'css'; iconClass = 'fab fa-css3-alt css-icon'; }

    headerTab.innerHTML = `<i class="${iconClass}"></i> ${tabName}.${extension} <i class="fas fa-times close-tab"></i>`;
    headerTab.classList.add('active');
    
    document.getElementById('current-file').innerText = `${tabName}.${extension}`;
}

// Efek mengetik sederhana untuk Home
const textToType = "Fullstack Developer & IoT Enthusiast";
const typeWriterElement = document.querySelector('.typewriter');
let i = 0;

// Kita reset teks dulu agar kosong saat loading awal (opsional, jika ingin animasi jalan)
// typeWriterElement.innerText = ""; 

function typeWriter() {
  if (i < textToType.length) {
    typeWriterElement.innerHTML += textToType.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
// Jalankan jika ingin animasi: typeWriter();