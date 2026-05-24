
// Cambio de tema
const temaBtn = document.getElementById('temaBtn');

if(temaBtn){
  temaBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('light-mode');
  });
}

// Slider
const slider = document.getElementById('slider-img');

const imagenes = [
  'img/juego1.png',
  'img/juego2.png',
  'img/juego3.png'
];

let index = 0;

if(slider){
  setInterval(()=>{
    index = (index + 1) % imagenes.length;
    slider.src = imagenes[index];
  },3000);
}

// Formulario
const form = document.getElementById('contactForm');

if(form){

  form.addEventListener('submit', function(e){

    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const resultado = document.getElementById('resultado');

    if(nombre === '' || correo === '' || mensaje === ''){

      resultado.textContent = '⚠️ Complete todos los campos';
      resultado.style.color = 'red';

    }else if(!correo.includes('@')){

      resultado.textContent = '⚠️ Correo inválido';
      resultado.style.color = 'orange';

    }else{

      resultado.textContent = '✅ Formulario enviado correctamente';
      resultado.style.color = 'lightgreen';
      form.reset();

    }

  });

}

// Acordeón
const accordions = document.querySelectorAll('.accordion');

accordions.forEach(acc => {

  acc.addEventListener('click', ()=>{

    const panel = acc.nextElementSibling;

    if(panel.style.display === 'block'){
      panel.style.display = 'none';
    }else{
      panel.style.display = 'block';
    }

  });

});
