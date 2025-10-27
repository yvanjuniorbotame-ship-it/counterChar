const texte = document.getElementById('texte');
const chars = document.getElementById('chars');
const words = document.getElementById('words');
const sentences = document.getElementById('sentences');
const noSpaces = document.getElementById('noSpaces');

texte.addEventListener('input', compter);
noSpaces.addEventListener('change', compter);

function compter() {
  let text = texte.value;
  
  if (noSpaces.checked) {
    text = text.replace(/\s+/g, ''); // Supprimer les espaces
  }

  const nbChars = text.length;
  const nbWords = texte.value.trim().split(/\s+/).filter(w => w !== '').length;
  const nbSentences = texte.value.split(/[.!?]+/).filter(s => s.trim() !== '').length;

  chars.textContent = nbChars;
  words.textContent = nbWords;
  sentences.textContent = nbSentences;
}
