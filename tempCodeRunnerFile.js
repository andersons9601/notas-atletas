let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }];

// Laço principal para percorrer cada atleta
for (let i = 0; i < atletas.length; i++) {

  // 1. Pega as notas originais (para o console.log)
  let notasOriginais = atletas[i].notas;

  // 2. Cria uma CÓPIA das notas e ordena
  //    (Usamos .slice(0) para criar a cópia)
  let notasOrdenadas = notasOriginais.slice(0).sort((a, b) => a - b);

  // 3. Pega apenas as 3 notas do meio (índices 1, 2, 3)
  let notasComputadas = notasOrdenadas.slice(1, 4);

  // 4. Soma as 3 notas do meio
  let somaDasNotas = 0;
  for (let j = 0; j < notasComputadas.length; j++) {
    somaDasNotas = somaDasNotas + notasComputadas[j];
  }

  // 5. Calcula a média
  let mediaValida = somaDasNotas / notasComputadas.length;

  // 6. Imprime tudo no console
  console.log("Atleta: " + atletas[i].nome);
  console.log("Notas Obtidas: " + notasOriginais); // Usamos as originais
  console.log("Média Válida: " + mediaValida);
  // Adiciona uma linha em branco para separar os atletas
  console.log(""); 
}