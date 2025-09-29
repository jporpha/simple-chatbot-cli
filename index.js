const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.setPrompt("Tú > ");
rl.prompt();

rl.on('line', (line) => {
  if (line.toLowerCase().includes("hola")) {
    console.log("Bot > ¡Hola! ¿Listo para codear en Node?");
  } else if (line.toLowerCase().includes("adios")) {
    console.log("Bot > ¡Nos vemos!");
    rl.close();
  } else {
    console.log("Bot > No entendí, pero sigo aprendiendo 🤖");
  }
  rl.prompt();
});