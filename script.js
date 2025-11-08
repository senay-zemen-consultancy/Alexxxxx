const welcome = document.getElementById('welcome');
const startBtn = document.getElementById('startBtn');
const formSection = document.getElementById('form-section');
const visaForm = document.getElementById('visaForm');
const backBtn = document.getElementById('backBtn');
const success = document.getElementById('success');
const fillAgain = document.getElementById('fillAgain');

startBtn.addEventListener('click', () => {
  welcome.classList.add('hidden');
  formSection.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
});

backBtn.addEventListener('click', () => {
  formSection.classList.add('hidden');
  welcome.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
});

visaForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if(!visaForm.checkValidity()){
    alert('እባክዎ ፎርሙን በትክክል መሙላትዎን check ያርጉ.');
    return;
  }
  if(!document.getElementById('signatureData').value){
    alert('Please provide your signature.');
    return;
  }
  formSection.classList.add('hidden');
  success.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
  visaForm.reset();
  document.getElementById('signaturePad').getContext('2d').clearRect(0,0,500,200);
  document.getElementById('signatureData').value = "";
});

fillAgain.addEventListener('click', () => {
  success.classList.add('hidden');
  welcome.classList.remove('hidden');
});

// File names for uploads
document.querySelectorAll('.dropzone input[type=file]').forEach(input => {
  input.addEventListener('change', () => {
    const files = Array.from(input.files).map(f => f.name).join(', ');
    if(files){
      input.parentElement.querySelector('p').textContent = files;
    } else {
      input.parentElement.querySelector('p').textContent = 'Drop files here or click to upload';
    }
  });
});

// Signature pad
const canvas = document.getElementById('signaturePad');
const ctx = canvas.getContext('2d');
let drawing = false;

function startDraw(e){
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}
function draw(e){
  if(!drawing) return;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#111827';
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
}
function stopDraw(){
  drawing = false;
  ctx.beginPath();
}
canvas.addEventListener('mousedown', startDraw);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDraw);
canvas.addEventListener('mouseleave', stopDraw);

// Touch support
canvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const x = e.touches[0].clientX - rect.left;
  const y = e.touches[0].clientY - rect.top;
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(x,y);
});
canvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if(!drawing) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.touches[0].clientX - rect.left;
  const y = e.touches[0].clientY - rect.top;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#111827';
  ctx.lineTo(x,y);
  ctx.stroke();
});
canvas.addEventListener('touchend', () => {drawing=false; ctx.beginPath();});

// Clear & Save signature
document.getElementById('clearSig').addEventListener('click', () => {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  document.getElementById('signatureData').value = "";
});

document.getElementById('saveSig').addEventListener('click', () => {
  const dataURL = canvas.toDataURL();
  document.getElementById('signatureData').value = dataURL;
  alert('Signature saved!');
});


function setupSignaturePad(canvasId, clearBtnId, saveBtnId, hiddenInputId) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext('2d');
  let drawing = false;

  function startDraw(e) {
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  }

  function draw(e) {
    if (!drawing) return;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#111827';
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
  }

  function stopDraw() {
    drawing = false;
    ctx.beginPath();
  }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDraw);
  canvas.addEventListener('mouseleave', stopDraw);

  // Touch support
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;
    drawing = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  });

  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#111827';
    ctx.lineTo(x, y);
    ctx.stroke();
  });

  canvas.addEventListener('touchend', () => {
    drawing = false;
    ctx.beginPath();
  });

  // Clear button
  document.getElementById(clearBtnId).addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById(hiddenInputId).value = "";
  });

  // Save button
  document.getElementById(saveBtnId).addEventListener('click', () => {
    const dataURL = canvas.toDataURL();
    document.getElementById(hiddenInputId).value = dataURL;
    alert(`Signature saved for ${canvasId}`);
  });
}

// Initialize both signature pads
setupSignaturePad('signaturePad1', 'clearSig1', 'saveSig1', 'signatureData1');
setupSignaturePad('signaturePad2', 'clearSig2', 'saveSig2', 'signatureData2');







