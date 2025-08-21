const btnKirim = document.getElementById('kirim');
const nomorInput = document.getElementById('nomor');
const pesanInput = document.getElementById('pesan');

// Fungsi kirim WA
function kirimWA(nomor, pesan){
  if(nomor && pesan){
    const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
    window.open(url, '_blank');
  } else {
    alert('Isi nomor dan pesan dulu bro!');
  }
}

btnKirim.addEventListener('click', ()=>{
  kirimWA(nomorInput.value.trim(), pesanInput.value.trim());
});

// Template pesan contoh
const templates = [
  'Halo, apa kabar?',
  'Tolong dibalas ya!',
  'Terima kasih banyak!',
  'Selamat pagi!',
  'Siap, terima kasih.'
];

const templateList = document.getElementById('template-list');
templates.forEach(t=>{
  const btn = document.createElement('button');
  btn.textContent = t;
  btn.addEventListener('click', ()=>{
    pesanInput.value = t;
    closePopup('template-popup');
  });
  templateList.appendChild(btn);
});

// Popup logic
function openPopup(id){
  document.getElementById(id).style.display = 'flex';
}
function closePopup(id){
  document.getElementById(id).style.display = 'none';
}

document.getElementById('kontak-btn').addEventListener('click', ()=> openPopup('kontak-popup'));
document.getElementById('template-btn').addEventListener('click', ()=> openPopup('template-popup'));

document.querySelectorAll('.popup-close').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    btn.parentElement.style.display='none';
  });
});