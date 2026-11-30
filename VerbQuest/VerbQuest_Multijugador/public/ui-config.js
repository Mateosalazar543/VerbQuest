'use strict';
((root) => {
  const en = Object.freeze({
    start: 'Start Practicing', daily: 'THE DAILY CHALLENGE ↗',
    dailyDescription: 'One verb at a time. Better every round.',
    solo: 'Single Player', multi: 'Multiplayer', startChallenge: 'Start Challenge',
    light: 'Light mode', dark: 'Dark mode',
    keyboard: 'Press A–D or 1–4 to answer · Enter to continue',
    nameNotice: 'Choose a respectful nickname. Offensive names trigger a brief scare with sound.',
    nameHint: '2–22 characters, including at least one Latin letter. Numbers, spaces, periods, underscores, apostrophes and hyphens are allowed. No insults, links or impersonation.',
    blocked: 'Nickname not allowed. Choose a respectful one.',
    invalid: 'Enter a nickname of 2–22 characters using the allowed characters.',
    close: 'Close', scare: 'Freddy Fazbear appears on screen',
    rules: 'Please follow the VerbQuest rules.',
    demoPrompt: 'Choose the correct answer', correct: 'Correct answer!', retry: 'Not quite. Try again!',
    demoNext: 'Next demo question', demoReset: 'Try again',
    connection: 'Could not connect to the server. If it is waking up, please try again shortly.',
    roomUnavailable: 'The room is unavailable.', reconnect: 'Reconnecting…',
    reconnectServer: 'Reconnecting to the server…', roomClosed: 'The room has closed.'
  });
  const errors = Object.freeze({
    'Nombre no permitido. Elige uno respetuoso.': en.blocked,
    'Escribe de 2 a 22 caracteres usando letras, números, espacios o guiones.': en.invalid,
    'Sala no encontrada o expirada.': 'Room not found or expired.',
    'Credenciales de sala incorrectas.': 'Invalid room credentials.',
    'El servidor alcanzó el límite de salas.': 'The server has reached its room limit.',
    'La capacidad debe ser de 10 a 50 jugadores.': 'Capacity must be between 10 and 50 players.',
    'Elige un tiempo entre 1 y 15 minutos.': 'Choose a time between 1 and 15 minutes.',
    'Modo no válido.': 'Invalid practice mode.',
    'La partida ya comenzó. No se admiten jugadores nuevos.': 'The match has already started. New players cannot join.',
    'La sala está completa.': 'The room is full.',
    'Ese nombre ya está ocupado en la sala.': 'That nickname is already taken.',
    'Solo el administrador puede iniciar la partida.': 'Only the administrator can start the match.',
    'La sala ya inició.': 'The match has already started.',
    'Espera a que entre al menos un jugador antes de iniciar la partida.': 'Wait for at least one player to join before starting.',
    'Solo los participantes activos pueden responder.': 'Only active players can answer.',
    'La partida no está abierta para responder.': 'The match is not accepting answers.',
    'Ya respondiste esta pregunta.': 'You already answered this question.',
    'Respuesta inválida.': 'Invalid answer.',
    'No puedes avanzar todavía.': 'You cannot advance yet.',
    'El administrador ha cerrado la sala.': 'The administrator closed the room.',
    'La sala ya no existe.': 'The room no longer exists.',
    'Solicitud demasiado grande.': 'Request too large.',
    'JSON inválido.': 'Invalid JSON.',
    'Error inesperado.': 'Unexpected error.',
    'Acción no encontrada.': 'Action not found.'
  });
  const api = Object.freeze({
    en,
    answerIndex(key) { return /^[1-4]$/.test(key) ? Number(key)-1 : /^[a-d]$/i.test(key) ? key.toUpperCase().charCodeAt(0)-65 : -1; },
    isEditing(element) { return !!element && (element.isContentEditable || ['INPUT','TEXTAREA','SELECT'].includes(element.tagName)); },
    error(message, fallback = en.connection) { return Object.hasOwn(errors, message) ? errors[message] : fallback; },
    demo: Object.freeze([
      {word:'GO', options:['went','gone','goes','going'], correct:0},
      {word:'SEE', options:['seen','sees','saw','seeing'], correct:2},
      {word:'WRITE', options:['written','wrote','writes','writing'], correct:1}
    ])
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VerbQuestUI = api;
})(globalThis);
