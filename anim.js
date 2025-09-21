// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Este es un vínculo sin eras", time: 25 },
  { text: "En nuestros labios", time: 30 },
  { text: "Vive nuestro pasado", time: 34 },
  { text: "Este es un vínculo sin eras", time: 39 },
  { text: "Nuestro futuro", time: 43 },
  { text: "Vivimos a diario", time: 45 },

  { text: "Si acaba el mundo hoy", time: 53 },
  { text: "Si no sale el sol", time: 56 },
  { text: "No importaría, pues", time: 59 },
  { text: "Tu rostro puedo ver", time: 62 },

  { text: "Tu risa es curativa", time: 65 },
  { text: "De mi alma medicina", time: 68 },
  { text: "Me haces compañía", time: 73 },
  { text: "Por telepatía", time: 76 },

  { text: "Si no estamos de frente", time: 80 },
  { text: "Te veo de reojo", time: 83 },
  { text: "En mi mente", time: 87 },

  { text: "Este es un vínculo sin eras", time: 94 },
  { text: "En nuestros labios", time: 99 },
  { text: "Vive nuestro pasado", time: 103 },
  { text: "Este es un vínculo sin eras", time: 108 },
  { text: "Nuestro futuro", time: 112 },
  { text: "Vivimos a diario", time: 115 },

  { text: "En tu boca me perdí", time: 136 },
  { text: "Y pude sentir", time: 140 },
  { text: "Todo tu dolor", time: 143 },
  { text: "De tiempo anterior", time: 146 },

  { text: "Y sentiste en mí", time: 150 },
  { text: "Lo que sufrí sin ti", time: 153 },
  { text: "Más hoy que te encontré", time: 155 },
  { text: "Nunca me iré", time: 159 },

  { text: "Lágrimas juntamos", time: 163 },
  { text: "Luego con un beso", time: 168 },
  { text: "En el tiempo viajamos", time: 173 },

  { text: "Este es un vínculo sin eras", time: 202 },
  { text: "Hemos vencidoo", time: 207 },
  { text: "Ya lo sufrido", time: 212 },
  { text: "Este es un vínculo sin eras", time: 217 },
  { text: "Lo que tenemos", time: 223 },
  { text: "Nadie ha tenido", time: 227 },

  { text: "Eres testamento", time: 232 },
  { text: "Eres mi máquina", time: 235 },
  { text: "Del tiempo", time: 239 },

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);