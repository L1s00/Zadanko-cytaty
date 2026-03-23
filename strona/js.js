const cytaty = [
  "Nie poddawaj się, bo nigdy nie wiesz, ile kroków Cię dzieli od celu.",
  "Każdy dzień to nowa szansa, nawet jeśli wstajesz lewą nogą.",
  "Małe kroki też prowadzą do wielkich zmian.",
  "Ctrl+Z nie działa w prawdziwym życiu.",
  "Być na lekcjach, czy nie być, o to jest pytanie",
  
];

function losuj() {
  const i = Math.floor(Math.random() * cytaty.length);
  document.getElementById('cytat').textContent = cytaty[i];
}