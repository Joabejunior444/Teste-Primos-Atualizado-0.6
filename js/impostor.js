window.onload = function() {
    console.log("Sistema Pronto! Estrelas em movimento...");

    // --- BANCO DE DADOS ---
    const palavrasDoJogo = {
        "Vida": [
            {palavra: "Celular", dica: "Tecnologia"}, {palavra: "Arroz", dica: "Alimento"},
            {palavra: "Feijão", dica: "Alimento"}, {palavra: "Pizza", dica: "Comida"},
            {palavra: "Chocolate", dica: "Doce"}, {palavra: "Café", dica: "Bebida"},
            {palavra: "Água", dica: "Essencial"}, {palavra: "Carro", dica: "Transporte"},
            {palavra: "Ônibus", dica: "Transporte Público"}, {palavra: "Bicicleta", dica: "Transporte"},
            {palavra: "Computador", dica: "Tecnologia"}, {palavra: "Internet", dica: "Conexão"},
            {palavra: "Televisão", dica: "Entretenimento"}, {palavra: "Netflix", dica: "Streaming"},
            {palavra: "Filme", dica: "Cinema"}, {palavra: "Titanic", dica: "Filme"},
            {palavra: "Vingadores", dica: "Filme"}, {palavra: "Música", dica: "Som"},
            {palavra: "Fone de Ouvido", dica: "Áudio"}, {palavra: "Livro", dica: "Leitura"},
            {palavra: "Escola", dica: "Educação"}, {palavra: "Professor", dica: "Profissão"},
            {palavra: "Médico", dica: "Saúde"}, {palavra: "Hospital", dica: "Saúde"},
            {palavra: "Farmácia", dica: "Remédio"}, {palavra: "Mercado", dica: "Compras"},
            {palavra: "Padaria", dica: "Comida"}, {palavra: "Restaurante", dica: "Refeição"},
            {palavra: "Cama", dica: "Descanso"}, {palavra: "Sono", dica: "Descanso"},
            {palavra: "Chuveiro", dica: "Banho"}, {palavra: "Escova de Dentes", dica: "Higiene"},
            {palavra: "Roupa", dica: "Vestuário"}, {palavra: "Sapato", dica: "Calçado"},
            {palavra: "Relógio", dica: "Tempo"}, {palavra: "Calendário", dica: "Datas"},
            {palavra: "Dinheiro", dica: "Economia"}, {palavra: "Banco", dica: "Finanças"},
            {palavra: "Trabalho", dica: "Emprego"}, {palavra: "Férias", dica: "Descanso"},
            {palavra: "Viagem", dica: "Lazer"}, {palavra: "Praia", dica: "Lazer"},
            {palavra: "Cinema", dica: "Filme"}, {palavra: "Shopping", dica: "Compras"},
            {palavra: "Amizade", dica: "Relação"}, {palavra: "Família", dica: "Relação"},
            {palavra: "Amor", dica: "Sentimento"}
        ],
        "Alimentos": [
            {palavra: "Arroz", dica: "Grão"}, {palavra: "Feijão", dica: "Leguminosa"},
            {palavra: "Macarrão", dica: "Massa"}, {palavra: "Pizza", dica: "Massa"},
            {palavra: "Lasanha", dica: "Forno"}, {palavra: "Hambúrguer", dica: "Fast Food"},
            {palavra: "Cachorro-Quente", dica: "Lanche"}, {palavra: "Coxinha", dica: "Salgado"},
            {palavra: "Empada", dica: "Salgado"}, {palavra: "Pastel", dica: "Fritura"},
            {palavra: "Pão", dica: "Padaria"}, {palavra: "Pão de Queijo", dica: "Mineiro"},
            {palavra: "Queijo", dica: "Laticínio"}, {palavra: "Presunto", dica: "Frios"},
            {palavra: "Ovo", dica: "Proteína"}, {palavra: "Carne", dica: "Proteína"},
            {palavra: "Frango", dica: "Ave"}, {palavra: "Peixe", dica: "Mar"},
            {palavra: "Sushi", dica: "Japonesa"}, {palavra: "Salada", dica: "Saudável"},
            {palavra: "Batata", dica: "Tubérculo"}, {palavra: "Batata Frita", dica: "Fritura"},
            {palavra: "Milho", dica: "Espiga"}, {palavra: "Tomate", dica: "Legume"},
            {palavra: "Alface", dica: "Folha"}, {palavra: "Cenoura", dica: "Legume"},
            {palavra: "Maçã", dica: "Fruta"}, {palavra: "Banana", dica: "Fruta"},
            {palavra: "Laranja", dica: "Cítrica"}, {palavra: "Uva", dica: "Fruta"},
            {palavra: "Manga", dica: "Fruta"}, {palavra: "Abacaxi", dica: "Fruta"},
            {palavra: "Melancia", dica: "Fruta"}, {palavra: "Sorvete", dica: "Gelado"},
            {palavra: "Chocolate", dica: "Doce"}, {palavra: "Bolo", dica: "Sobremesa"},
            {palavra: "Torta", dica: "Recheio"}, {palavra: "Brigadeiro", dica: "Doce"},
            {palavra: "Pudim", dica: "Sobremesa"}, {palavra: "Biscoito", dica: "Lanche"},
            {palavra: "Cereal", dica: "Café da Manhã"}, {palavra: "Iogurte", dica: "Laticínio"},
            {palavra: "Leite", dica: "Bebida"}, {palavra: "Suco", dica: "Bebida"},
            {palavra: "Refrigerante", dica: "Bebida"}, {palavra: "Café", dica: "Bebida"},
            {palavra: "Chá", dica: "Bebida"}
        ]
    };

    // --- ESTADO GLOBAL ---
    let playerNames = ["Jogador 1", "Jogador 2", "Jogador 3"];
    let impostorCount = 1;
    let categoriaAtual = "Vida";
    let tempoSelecionado = "∞";
    let listaFinalDeJogadores = [];
    let indiceRevelacao = 0;
    let timerInterval;
    let palavrasUsadas = {};

    // --- ELEMENTOS DA TELA ---
    const pDisplay = document.getElementById('p-count');
    const iDisplay = document.getElementById('i-count');
    const tDisplay = document.getElementById('t-count');
    const catDisplay = document.querySelector('.card-value-small');
    const namesContainer = document.getElementById('names-container');

    // --- LÓGICA DE JOGADORES (CORRIGIDA) ---
    
    // Captura o que está escrito nos inputs antes de mexer na lista
    window.captureNames = function() {
        const inputs = document.querySelectorAll('.player-input');
        if (inputs.length > 0) {
            playerNames = Array.from(inputs).map(input => input.value.trim() || "Anônimo");
        }
    };

    window.renderNameInputs = function() {
        namesContainer.innerHTML = '';
        playerNames.forEach((nome, i) => {
            namesContainer.innerHTML += `
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
                    <div style="flex-grow: 1;">
                        <input type="text" class="player-input" value="${nome}" 
                            style="width: 100%; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.2); 
                            color: white; padding: 12px; border-radius: 10px; font-family: 'Orbitron';">
                    </div>
                    <button onclick="removePlayer(${i})" style="background: rgba(255,0,0,0.1); border: 1px solid #ff4444; color: #ff4444; width: 45px; height: 45px; border-radius: 10px; cursor: pointer;">🗑️</button>
                </div>
            `;
        });
        namesContainer.innerHTML += `<button onclick="addExtraPlayer()" style="background: none; border: 1px dashed var(--neon-blue); color: var(--neon-blue); width: 100%; padding: 10px; border-radius: 10px; font-family: 'Orbitron'; cursor: pointer;">+ ADICIONAR JOGADOR</button>`;
    };

    document.getElementById('card-players').onclick = () => {
        renderNameInputs();
        document.getElementById('modal-names').style.display = 'block';
    };

    window.addExtraPlayer = () => {
        if (playerNames.length < 20) {
            captureNames(); // Salva antes de renderizar novo
            playerNames.push(`Jogador ${playerNames.length + 1}`);
            renderNameInputs();
        }
    };

    window.removePlayer = (index) => {
        if (playerNames.length > 3) {
            captureNames(); // Salva antes de remover
            playerNames.splice(index, 1);
            renderNameInputs();
        } else { alert("Mínimo de 3 jogadores!"); }
    };

    window.saveNames = () => {
        captureNames();
        pDisplay.innerText = playerNames.length;
        closeNames();
    };

    window.closeNames = () => document.getElementById('modal-names').style.display = 'none';

    // --- LÓGICA DE CONFIGURAÇÃO ---
    document.getElementById('btn-plus').onclick = () => {
        if (impostorCount < Math.floor(playerNames.length / 2)) {
            impostorCount++;
            iDisplay.innerText = impostorCount;
        } else { alert("Muitos impostores para poucos jogadores!"); }
    };

    document.getElementById('btn-minus').onclick = () => {
        if (impostorCount > 1) {
            impostorCount--;
            iDisplay.innerText = impostorCount;
        }
    };

    document.getElementById('card-timer').onclick = () => document.getElementById('modal-timer').style.display = 'block';
    document.getElementById('card-categories').onclick = () => document.getElementById('modal-categories').style.display = 'block';
    
    window.selectTimer = (t) => { tempoSelecionado = t; tDisplay.innerText = t; closeTimer(); };
    window.selectCategory = (cat) => { categoriaAtual = cat; catDisplay.innerText = cat.toUpperCase(); closeCategories(); };
    
    window.closeTimer = () => document.getElementById('modal-timer').style.display = 'none';
    window.closeCategories = () => document.getElementById('modal-categories').style.display = 'none';
    window.openHelp = () => document.getElementById('modal-help').style.display = 'block';
    window.closeHelp = () => document.getElementById('modal-help').style.display = 'none';

    // --- LÓGICA DO JOGO ---
    document.getElementById('start-btn').onclick = function() {
        saveNames();

        if (!palavrasUsadas[categoriaAtual]) palavrasUsadas[categoriaAtual] = [];
        let categoriaSelecionada = palavrasDoJogo[categoriaAtual];
        let palavrasDisponiveis = categoriaSelecionada.filter(p => !palavrasUsadas[categoriaAtual].includes(p.palavra));

        if (palavrasDisponiveis.length === 0) {
            palavrasUsadas[categoriaAtual] = [];
            palavrasDisponiveis = categoriaSelecionada;
        }

        const sorteio = palavrasDisponiveis[Math.floor(Math.random() * palavrasDisponiveis.length)];
        palavrasUsadas[categoriaAtual].push(sorteio.palavra);

        const dicaAtivada = document.getElementById('hint-toggle').checked;

        listaFinalDeJogadores = playerNames.map(nome => ({
            nome: nome,
            papel: sorteio.palavra,
            impostor: false
        }));

        let sorteados = 0;
        while (sorteados < impostorCount) {
            let rand = Math.floor(Math.random() * listaFinalDeJogadores.length);
            if (!listaFinalDeJogadores[rand].impostor) {
                listaFinalDeJogadores[rand].impostor = true;
                listaFinalDeJogadores[rand].papel = dicaAtivada ? 
                    `IMPOSTOR 👺\nDICA: ${sorteio.dica.toUpperCase()}` : "VOCÊ É O IMPOSTOR! 👺";
                sorteados++;
            }
        }

        indiceRevelacao = 0;
        document.getElementById('modal-reveal').style.display = 'flex';
        prepararVezDoJogador();
    };

    function prepararVezDoJogador() {
        const p = listaFinalDeJogadores[indiceRevelacao];
        document.getElementById('reveal-player-name').innerText = p.nome.toUpperCase();
        document.getElementById('reveal-text').innerText = p.papel;
        document.getElementById('reveal-text').style.display = 'none';
        document.getElementById('reveal-eye').style.display = 'block';
        document.getElementById('btn-show-role').style.display = 'block';
        document.getElementById('btn-next-player').style.display = 'none';
    }

    document.getElementById('btn-show-role').onclick = function() {
        document.getElementById('reveal-text').style.display = 'block';
        document.getElementById('reveal-eye').style.display = 'none';
        this.style.display = 'none';
        document.getElementById('btn-next-player').style.display = 'block';
    };

    document.getElementById('btn-next-player').onclick = function() {
        indiceRevelacao++;
        if (indiceRevelacao < listaFinalDeJogadores.length) {
            prepararVezDoJogador();
        } else {
            document.getElementById('modal-reveal').style.display = 'none';
            iniciarDebate(); 
        }
    };

    function iniciarDebate() {
        const modalGame = document.getElementById('modal-gameplay');
        const timerDoc = document.getElementById('timer-run');
        const starterDoc = document.getElementById('starter-player');
        
        modalGame.style.display = 'flex';
        const sorteado = listaFinalDeJogadores[Math.floor(Math.random() * listaFinalDeJogadores.length)];
        starterDoc.innerText = sorteado.nome.toUpperCase();

        if (tempoSelecionado === "∞") {
            timerDoc.innerText = "∞";
            return;
        }

        let totalSegundos = parseInt(tempoSelecionado) * 60;
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            let min = Math.floor(totalSegundos / 60);
            let sec = totalSegundos % 60;
            timerDoc.innerText = `${min}:${sec < 10 ? '0' : ''}${sec}`;
            if (--totalSegundos < 0) {
                clearInterval(timerInterval);
                window.mostrarResultados();
            }
        }, 1000);
    }

    window.mostrarResultados = function() {
        clearInterval(timerInterval);
        document.getElementById('modal-gameplay').style.display = 'none';
        const impostores = listaFinalDeJogadores.filter(p => p.impostor).map(p => p.nome);
        const cidadao = listaFinalDeJogadores.find(p => !p.impostor);

        document.getElementById('impostors-list').innerText = impostores.join(", ").toUpperCase();
        document.getElementById('final-word').innerText = cidadao.papel.toUpperCase();
        document.getElementById('modal-results').style.display = 'flex';
    };

    window.reiniciarRodada = () => {
        document.getElementById('modal-results').style.display = 'none';
        document.getElementById('start-btn').click();
    };

    window.voltarAoMenu = () => document.getElementById('modal-results').style.display = 'none';

    // Botão Revelar com Confirmação
    const btnEndGame = document.getElementById('btn-end-game');
    btnEndGame.onclick = function() {
        if (this.innerText.includes("REVELAR")) {
            this.innerText = "CLIQUE PARA CONFIRMAR! ⚠️";
            this.style.background = "linear-gradient(90deg, #ff8c00, #ff4444)";
            this.confirmationTimeout = setTimeout(() => {
                this.innerText = "REVELAR IMPOSTOR";
                this.style.background = "#ff4444";
            }, 4000);
        } else {
            clearTimeout(this.confirmationTimeout);
            window.mostrarResultados();
            this.innerText = "REVELAR IMPOSTOR";
            this.style.background = "#ff4444";
        }
    }; 
    // --- FUNÇÕES DO PRIMOS PLUS ---
    window.openPremiumAlert = function() {
        document.getElementById('modal-premium').style.display = 'flex';
    };

    window.closePremium = function() {
        document.getElementById('modal-premium').style.display = 'none';
    };
};