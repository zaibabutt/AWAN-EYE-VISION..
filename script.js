const cards = document.querySelectorAll('.style-card');

cards.forEach(card => {
  card.addEventListener('touchstart', () => {
    card.classList.add('is-active');
  });

  card.addEventListener('touchend', () => {
    setTimeout(() => card.classList.remove('is-active'), 400);
  });

  card.addEventListener('click', () => {
    card.style.transform = 'scale(0.98)';
    setTimeout(() => {
      card.style.transform = 'scale(1)';
    }, 150);
  });
});
radios.forEach(radio => {
  radio.addEventListener('change', () => {
    if (radio.value === 'cod') {
      codInfo.classList.remove('hidden');
      easypaisaInfo.classList.add('hidden');
    } else {
      codInfo.classList.add('hidden');
      easypaisaInfo.classList.remove('hidden');
    }
  });
});

document.querySelector('.order-btn').addEventListener('click', () => {
  const selected = document.querySelector('input[name="payment"]:checked').value;
  if (selected === 'cod') {
    alert('Cash On Delivery selected! Order confirm ho gaya.');
  } else {
    alert('Easypaisa par advance payment karain: 03190451497');
  }
});

document.querySelectorAll('.nav-item > a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const drop = link.parentElement.querySelector('.dropdown');
    const isOpen = drop.style.display === 'flex';
    document.querySelectorAll('.dropdown').forEach(d => d.style.display = 'none');
    drop.style.display = isOpen ? 'none' : 'flex';
  });
});
// Button click par active black ho jayega
document.querySelectorAll('.vibe-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.vibe-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

function showAll(e){
  e.preventDefault();
  document.getElementById('naRow').classList.toggle('show-all');
}
function scrollNext(){
  document.getElementById('naRow').scrollBy({left:350, behavior:'smooth'});
}
