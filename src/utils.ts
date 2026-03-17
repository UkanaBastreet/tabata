export function speak(text: string) {
  // Создаем объект речевого сообщения
  const utterance = new SpeechSynthesisUtterance(text);

  // Настройка голоса (опционально)
  utterance.lang = "ru-RU"; // Русский язык
  utterance.pitch = 1; // Высота тона (0 до 2)
  utterance.rate = 2; // Скорость (0.1 до 10)
  utterance.volume = 2; // Громкость (0 до 1)

  // Запускаем речь
  window.speechSynthesis.speak(utterance);
}
