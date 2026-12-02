// ==========================================================================
// Controle das agencia de viagem: Viagens entre ilhas 
//==========================================================================


// =============================================== 
// Os dados da viagem 
// //============================================

    
 const Viagens = "viagens entre ilhas ";

  let origem = "Praia, Santiago";
  let destino = "São Filipe, (Fogo)";
  let precoBilhete = 3500;
  let passageiros = 2;
  let lugaresLivre = 120;
  let temCamarote = false;
  let numeroLugar;
  let observacoes = null;

  
// ===============================================
// 3. O bilhete
// ===============================================

// Com 2 passageiros e 27 lugares

let total = precoBilhete * passageiros;
lugaresLivre = lugaresLivre - passageiros;
numeroLugar = 27;          

console.log(`Viagens: ${origem} -> ${destino}`);
console.log(`Passageiros: ${passageiros}`);
console.log(`Lugar: ${numeroLugar}`);
console.log(`Camarote: ${temCamarote}`);
console.log(`Total: ${total} escudos`);
console.log(`Lugares livres no barco: ${lugaresLivre}`);

// 4. somando mais 1 passageiro (2+1)

passageiros = passageiros + 1;
total = precoBilhete * passageiros; 
lugaresLivre = lugaresLivre - 1;

console.log(`Com ${passageiros} passageiros o total dos bilhetes fica ${total} escudos`);
console.log(`Lugares livres no barco agora é: ${lugaresLivre}`);