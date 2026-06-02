// Estado do Jogo
let money = 100;
let ecoScore = 50;
let day = 1;
let currentTool = null;

// Upgrades adquiridos
let upgrades = {
  solar: false,
  bio: false
};

// Estado dos 4 lotes da fazenda
// status: 'vazio', 'crescendo', 'pronto'
let plots = [
  { status: 'vazio', progress: 0, water: 100 },
  { status: 'vazio', progress: 0, water: 100 },
  { status: 'vazio', progress: 0, water: 100 },
  { status: 'vazio', progress: 0, water: 100 }
];

// Selecionar ferramenta ativa
function setTool(tool) {
  currentTool = tool;
  document.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
  // Destaca o botão selecionado
  event.target.classList.add('active');
}

// Interação com o lote de terra
function interactPlot(index) {
  let plot = plots[index];
  let plotEl = document.querySelectorAll('.plot')[index];

  if (!currentTool) {
    addLog("Selecione uma ferramenta ou ação primeiro!");
    return;
  }

  if (currentTool === 'plant') {
    if (plot.status !== 'vazio') {
      addLog("Este lote já está ocupado!");
      return;
    }
    if (money >= 10) {
      money -= 10;
      plot.status = 'crescendo';
      plot.progress = 0;
      plot.water = 100;
      addLog(`Lote ${index + 1}: Soja Sustentável plantada!`);
    } else {
      addLog("Dinheiro insuficiente para plantar!");
    }
  } 
  
  else if (currentTool === 'water') {
    plot.water = Math.min(plot.water + 40, 100);
    addLog(`Lote ${index + 1} irrigado com sistema gota-a-gota.`);
  } 
  
  else if (currentTool === 'harvest') {
    if (plot.status === 'pronto') {
      let reward = 25;
      money += reward;
      ecoScore = Math.min(ecoScore + 5, 100); // Práticas sustentáveis aumentam score eco
      plot.status = 'vazio';
      plot.progress = 0;
      addLog(`Lote ${index + 1} colhido! Lucro de $${reward} e bônus ecológico.`);
    } else {
      addLog("Não há nada pronto para colher aqui.");
    }
  }

  updateUI();
}

// Comprar Upgrades Sustentáveis
function buyUpgrade(type