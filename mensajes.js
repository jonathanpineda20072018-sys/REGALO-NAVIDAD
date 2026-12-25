/* ============================================================
   AQUÍ SE CAMBIA TODO LO QUE DICE LA CARTA.
   Edita solo lo que está entre comillas y guarda.
   ============================================================ */
const MENSAJES = {

  // Pantalla del regalito
  inicio: "Tengo algo para ti",
  pista:  "Toca el regalito",

  // Letrero que se escribe en la casa (dos palabras o renglones)
  letrero: ["Feliz", "Navidad"],

  // Calcetines de la chimenea con sus iniciales
  iniciales: ["I", "A"],

  // Sobre que cuelga del árbol. Cada renglón es un párrafo.
  carta: {
    saludo: "Hola, mi vida:",
    parrafos: [
      "Tal vez no puedo darte regalos físicos aún, pero te escribo esta cartita con mucho amor. No sé muy bien en qué momento te convertiste en una parte tan importante de mi vida, pero lo que sí sé es que de todo lo que me pasó este año, tú eres lo mejor que me pudo pasar. Espero poder pasar contigo todas las navidades que siguen contigo, y mejor aún si es a tu lado.",
      "A veces no hacemos nada especial, y aun así me voy a dormir contento solo porque hablé contigo ❤️. Esta Navidad no esperaba nada, pero Santa me dio lo mejor, una amiga, mejor amiga y en un futuro mi mujer 🫶🏻.",
      "Espero te la pases muy bien en Nochebuena y Navidad. Ojalá te abracen mucho, comas muy rico, te diviertas con tu familia, que te entusiasmes abriendo regalitos, te rías hasta más no poder. Feliz Navidad, mi vida 🐨🫶🏻🦦✨.",
      "Gracias por estar."
    ],
    firma: "Con cariño, Ale 🫶🏻"
  },

  // Foto que cuelga del árbol. Pon las imágenes en la carpeta "fotos"
  // con estos nombres. Las que no existan simplemente no salen.
  fotos: [
    { archivo: "fotos/foto1.jpg", texto: "Un recuerdo juntos 🫶🏻" }
  ],

  // Corazón que cuelga del árbol: salen de una en una,
  // en desorden y sin repetirse. Para quitar alguna, borra su renglón.
  corazon: {
    titulo: "Cositas que me gustan de ti",
    lista: [
      // Las de siempre
      "Cómo te ríes cuando algo de verdad te da risa.",
      "Que contigo el silencio no incomoda.",
      "Que me dan ganas de contarte todo, hasta lo que no importa.",
      "Que un mensaje tuyo me arregla el día.",

      // De cómo te ves
      "Tu sonrisa, sobre todo la que se te escapa sin querer.",
      "Tus ojos, aunque sea por medio de una pantalla.",
      "Tu cabello rosita, que te queda increíble.",
      "La cara seria que pones y que a mí me da ternura.",
      "Lo bonita que te ves hasta despeinada.",
      "Tus manitas cuando me haces un corazón en la cámara.",

      // De lo que haces
      "Que te quedes en la llamada aunque no tengamos nada que decir.",
      "Cómo me cuentas tu día, con todo y detalles.",
      "Que te acuerdes de cosas chiquitas que te dije hace mucho.",
      "Cómo miras la pantalla cuando crees que no te veo.",
      "Que digas “ya me voy a dormir” y sigamos hablando otra hora.",
      "Que me preguntes si ya comí.",
      "Que te rías de mis chistes, hasta de los malos.",
      "Cómo saludas cuando apenas conecta la videollamada.",
      "Que me mandes cosas porque te acordaste de mí.",

      // De cómo eres
      "Lo fuerte que eres, hasta en los días pesados.",
      "Que seas tan tú, sin fingir nada.",
      "Lo linda que eres con la gente que quieres.",
      "Que me escuches de verdad cuando te cuento algo.",
      "Que veas las cosas de una forma que a mí nunca se me ocurre.",

      // De lo que me haces sentir
      "Que una llamada contigo se me pase volando.",
      "Que te sienta cerca aunque haya una pantalla en medio.",
      "Que ver tu nombre en mi celular me cambie el humor.",
      "Que contigo pueda ser yo, sin pena.",
      "Que me des ganas de ser mejor.",
      "Que me hagas contar los días para verte en persona.",

      // Esta siempre sale al final
      "Que eres tú."
    ]
  },

  // Galleta que cuelga del árbol
  vale: {
    titulo: "Vale para",
    texto:  "Puedes pedirme, preguntarme lo que quieras o hacerme lo que quieras sin que yo pueda negarme.",
    nota:   "No caduca, se canjea conmigo."
  },

  // Los 2 regalos de abajo. Cuando ya tengan algo, cambia el texto
  // y, si quieres, pon una imagen: imagen: "fotos/sorpresa.jpg"
  regalos: [
    { juego: true, texto: "Júntalos",
      nota: "Atrapa las estrellas y hazles un puente",
      // Esto dice cada estrella al atraparla (son 12)
      palabras: ["una videollamada", "un buenas noches", "una risa", "un ¿ya comiste?",
                 "una canción", "un corazón con las manos", "un mensajito", "una indirecta",
                 "un ratito en silencio", "una hora más", "una promesa", "un te quiero"],
      pistaCaminar: "Tócalos para que caminen",
      pistaAbrazo: "Mantén presionado para que se abracen",
      final: "Un día se acabará la distancia",
      notaFinal: "y ese día te abrazaré así" },
    { texto: "Te grabé algo", nota: "Ponle sonido y dale play", video: "video-regalo.mp4" }
  ],

  // Tocadiscos de la campana. Los archivos van en esta carpeta.
  // "mensaje" es lo que sale cuando ella pone esa canción.
  // Dibujos: brillo, corazon, limon, estrella, corona, nieve
  carpetaCanciones: "CANCIONES PARA CARTA NAVIDAD",
  canciones: [
    { archivo: "Perfecta.mp3",
      titulo: "Perfecta", artista: "", color: "#c8202f", dibujo: "brillo",
      mensaje: "Esta canción es para nosotros. Somos amigos, pero queremos algo más, jijiji ❤️" },
    { archivo: "Eres - Café Tacuba.mp3",
      titulo: "Eres", artista: "Café Tacvba", color: "#d9772b", dibujo: "corazon",
      mensaje: "Esta canción te la dedico porque quiero que sepas que tú eres lo que más yo amo, y sin ti siento que mi vida se va 🫶🏻" },
    { archivo: "Frances Limon.mp3",
      titulo: "Francés Limón", artista: "", color: "#d9b21f", dibujo: "limon",
      mensaje: "Esta canción me recuerda que algún día iré a verte y por fin podré ver tus ojitos lindos en persona 💕" },
    { archivo: "Good Kid - From The Start (Laufey Cover).mp3",
      titulo: "From The Start", artista: "Good Kid (cover de Laufey)", color: "#7a4fb0", dibujo: "estrella",
      mensaje: "Recuerdo cuando ponía esta canción como indirecta y yo decía que no sabía lo que decía, cuando claramente era todo lo que yo sentía. Desde el inicio me enamoré de ti sin siquiera darme cuenta 😭🫶🏻" },
    { archivo: "Álvaro Diaz - Reina Pepiada (Audio Oficial).mp3",
      titulo: "Reina Pepiada", artista: "Álvaro Díaz", color: "#1c8a5e", dibujo: "corona",
      mensaje: "Otra cancioncita que me encanta, porque aunque no estoy contigo, quiero que sepas que siempre estaré para ti. Y aunque no tenga mucho que ofrecer aún, créeme que yo me siento rico contigo 💞" },
    { archivo: "Sia - Snowman.mp3",
      titulo: "Snowman", artista: "Sia", color: "#3b7fc4", dibujo: "nieve",
      mensaje: "Esta cancioncita algún día la bailaremos juntos, bajo la lluvia o bajo la nieve. Es una promesa 🫶🏻" }
  ]
};
