
// Daftar kontak contoh
const kontak = [
  {nama:'ayank', nomor:'6285318480587'},
  {nama:'Edo', nomor:'62'},
  {nama:'Adre', nomor:'628'},
  {nama:'Mira', nomor:'628'},
  {nama:'Epa', nomor:'62'}
];

// Render kontak
const kontakList = document.getElementById('kontak-list');
kontak.forEach(k=>{
  const btn = document.createElement('button');
  btn.textContent = k.nama;
  btn.addEventListener('click', ()=>{
    nomorInput.value = k.nomor;
    closePopup('kontak-popup');
  });
  kontakList.appendChild(btn);
});
