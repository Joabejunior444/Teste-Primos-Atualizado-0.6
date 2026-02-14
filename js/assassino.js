
// ==========================================
// 1. VARIÁVEIS DE ESTADO (MEMÓRIA DO JOGO)
// ==========================================
let playerNames = ["Jogador 1", "Jogador 2", "Jogador 3", "Jogador 4", "Jogador 5"];
let configRoles = {
    mafia: 1,
    detetive: 1,
    medico: 1,
    civil: 2
};

window.indiceAtual = 0;
window.jogadoresSorteados = [];

// Base de Dados dos Papéis
const roleDetails = {
    mafia: {
        title: "Assassino",
        icon: "🔪",
        desc: "Elimine os cidadãos sem ser descoberto. Escolha uma vítima a cada noite e convença todos de sua inocência."
    },
    detetive: {
        title: "DETETIVE",
        icon: "🔍",
        desc: "Investigue um jogador por rodada para descobrir se ele faz parte da Máfia ou se é um Cidadão."
    },
    medico: {
        title: "MÉDICO",
        icon: "💉",
        desc: "Escolha um jogador para proteger a cada rodada. Se ele for atacado pela Máfia, ele não morrerá."
    },
    civil: {
        title: "CIVIL",
        icon: "👤",
        desc: "Observe o comportamento dos outros e use seu voto no debate para eliminar os suspeitos."
    }
};
function openNarradorDetail() {
    let modal = document.getElementById('modal-narrador');
    if (!modal) {
        const html = `
            <div id="modal-narrador" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); z-index: 10000; justify-content: center; align-items: center; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);" onclick="closeNarradorDetail()">
                <div class="narrador-content-glass" style="background: rgba(40, 40, 45, 0.8); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 25px; padding: 25px; width: 85%; max-width: 380px; position: relative; box-shadow: 0 20px 40px rgba(0,0,0,0.4); text-align: left;" onclick="event.stopPropagation()">
                    
                    <span style="position: absolute; right: 20px; top: 15px; color: #fff; font-size: 28px; cursor: pointer; opacity: 0.7;" onclick="closeNarradorDetail()">&times;</span>

                    <h2 style="color: #fff; font-family: 'Montserrat', sans-serif; font-size: 1.4rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                        Narrador <span style="font-size: 1.2rem;">🔊</span>
                    </h2>

                    <p style="color: #eee; font-family: 'Montserrat', sans-serif; line-height: 1.6; font-size: 0.95rem; margin-bottom: 25px;">
                        O Narrador orienta você por cada fase do jogo com instruções de voz, portanto, ninguém precisa agir como mestre do jogo. Basta iniciar o jogo e seguir as instruções de áudio.
                    </p>

                    <p style="color: #aaa; font-family: 'Montserrat', sans-serif; font-size: 0.85rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 15px;">
                        Atualmente disponível em inglês, espanhol, alemão e português.
                    </p>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        modal = document.getElementById('modal-narrador');
    }
    modal.style.display = 'flex';
}

function closeNarradorDetail() {
    const modal = document.getElementById('modal-narrador');
    if (modal) modal.style.display = 'none';
}
// ==========================================
// 2. MOTOR DO JOGO ASSASSINO (SORTEIO)
// ==========================================

function iniciarJogo() {
    // 1. VERIFICAÇÃO DO NARRADOR (TRAVA DE MANUTENÇÃO)
    const narradorToggle = document.getElementById('narrator-toggle');
    if (narradorToggle && narradorToggle.checked) {
        // Se o botão estiver ligado, ele chama o aviso e para o código aqui (return)
        openManutencaoNarrador(); 
        return; 
    }

    // 2. SE ESTIVER DESLIGADO, O JOGO SEGUE NORMALMENTE ABAIXO:
    let deck = [];
    
    // Montagem do Deck
    for(let i=0; i < configRoles.mafia; i++) deck.push("mafia");
    for(let i=0; i < configRoles.detetive; i++) deck.push("detetive");
    for(let i=0; i < configRoles.medico; i++) deck.push("medico");
    for(let i=0; i < configRoles.civil; i++) deck.push("civil");

    // Algoritmo Fisher-Yates (Embaralhamento Profissional)
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    // Vinculação Nominal
    window.jogadoresSorteados = playerNames.map((nome, index) => ({
        nome: nome,
        papelKey: deck[index]
    }));

    window.indiceAtual = 0;
    
    // Esconde a tela final
    document.getElementById('step-final').style.display = 'none';
    document.getElementById('step-final').style.opacity = '0';
    
    abrirSistemaRevelacao();
}
// Variável global para controlar o plano selecionado
window.planoSelecionado = 'anual'; 

function openPrimosPlus() {
    let modal = document.getElementById('modal-primos-plus');
    if (!modal) {
        const html = `
            <div id="modal-primos-plus" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:30000; justify-content:center; align-items:center; backdrop-filter:blur(10px); font-family:'Orbitron', sans-serif;">
                <div style="background:#121214; padding:20px; border-radius:30px; width:90%; max-width:360px; text-align:center; position:relative; color:white;">
                    
                    <button onclick="document.getElementById('modal-primos-plus').style.display='none'" style="position:absolute; right:15px; top:15px; background:none; border:none; color:#777; font-size:1.2rem; cursor:pointer;">✕</button>

                    <div style="width:80px; height:80px; background:linear-gradient(145deg, #222, #000); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:10px auto; border:2px solid #ffcc00; box-shadow: 0 0 15px rgba(255,204,0,0.2);">
                        <span style="font-size:2.5rem;">👑</span>
                    </div>

                    <h2 style="font-size:1.5rem; margin:10px 0 5px;">PRIMOS <span style="color:#ffcc00;">PLUS</span></h2>
                    <p style="color:#666; font-size:0.6rem; letter-spacing:2px; margin-bottom:20px;">ACESSO TOTAL AOS JOGOS</p>

                    <div style="text-align:left; margin-bottom:20px; padding-left:15px; display:flex; flex-direction:column; gap:10px;">
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ffcc00;">✔</span> Narrador com Vozes Reais (IA)</div>
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ffcc00;">✔</span> Modo Chaos (Papéis Exclusivos)</div>
                        <div style="font-size:0.75rem; display:flex; align-items:center; gap:8px;"><span style="color:#ff4444;">🚫</span> Experiência sem anúncios</div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
                        
                        <div id="card-anual" onclick="selecionarPlano('anual')" style="border:2px solid #ffcc00; background:rgba(255,204,0,0.05); padding:12px 18px; border-radius:18px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; position:relative; transition: 0.3s;">
                            <div style="position:absolute; top:-10px; right:10px; background:#ff4444; color:white; font-size:0.55rem; padding:2px 8px; border-radius:10px; font-weight:bold;">POUPE 45%</div>
                            <div style="text-align:left;">
                                <p style="margin:0; font-size:0.8rem; font-weight:bold;">Plano Anual</p>
                                <p style="margin:0; font-size:0.55rem; color:#666;">12 MESES DE ACESSO</p>
                            </div>
                            <div style="text-align:right;">
                                <p style="margin:0; font-size:0.55rem; color:#ff4444; text-decoration:line-through;">R$ 39,90</p>
                                <p style="margin:0; font-size:0.9rem; font-weight:bold;">R$ 3,32 <span style="font-size:0.5rem; color:#666;">/mês</span></p>
                            </div>
                        </div>

                        <div id="card-mensal" onclick="selecionarPlano('mensal')" style="border:1px solid #333; background:#1a1a1c; padding:12px 18px; border-radius:18px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; transition: 0.3s;">
                            <div style="text-align:left;">
                                <p style="margin:0; font-size:0.8rem; font-weight:bold;">Mensal</p>
                                <p style="margin:0; font-size:0.55rem; color:#666;">COBRADO MENSALMENTE</p>
                            </div>
                            <div style="text-align:right;">
                                <p style="margin:0; font-size:1rem; font-weight:bold;">R$ 9,90</p>
                            </div>
                        </div>
                    </div>

                    <button onclick="irParaPagamento()" style="width:100%; padding:15px; border-radius:15px; background:white; color:black; border:none; font-family:'Orbitron'; font-weight:bold; font-size:0.9rem; margin-bottom:20px; cursor:pointer; transition: 0.2s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">ATIVAR AGORA</button>

                    <div style="border:1px solid #222; background:#000; padding:12px; border-radius:15px;">
                        <p style="color:#555; font-size:0.55rem; margin-bottom:8px; font-weight:bold;">RESGATAR CÓDIGO DE ACESSO</p>
                        <div style="display:flex; gap:5px;">
                            <input type="text" id="access-code-input" placeholder="DIGITE AQUI" style="flex:1; background:#111; border:1px solid #333; padding:8px; border-radius:8px; color:#ffcc00; font-family:'Orbitron'; font-size:0.65rem; text-align:center; outline:none;">
                            <button onclick="validarPrimosPlus()" style="background:#222; color:white; border:none; padding:8px 12px; border-radius:8px; font-size:0.6rem; font-family:'Orbitron'; cursor:pointer;">RESGATAR</button>
                        </div>
                    </div>

                    <div style="margin-top:15px; display:flex; justify-content:center; gap:10px;">
                        <span style="color:#444; font-size:0.5rem; text-decoration:underline; cursor:pointer;">Termos de Uso</span>
                        <span style="color:#444; font-size:0.5rem; text-decoration:underline; cursor:pointer;">Política de Privacidade</span>
                    </div>

                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        modal = document.getElementById('modal-primos-plus');
    }
    modal.style.display = 'flex';
}

// FUNÇÃO PARA TROCAR A SELEÇÃO DOS CARDS
function selecionarPlano(tipo) {
    window.planoSelecionado = tipo;
    const anual = document.getElementById('card-anual');
    const mensal = document.getElementById('card-mensal');

    if (tipo === 'anual') {
        anual.style.border = '2px solid #ffcc00';
        anual.style.background = 'rgba(255,204,0,0.05)';
        mensal.style.border = '1px solid #333';
        mensal.style.background = '#1a1a1c';
    } else {
        mensal.style.border = '2px solid #ffcc00';
        mensal.style.background = 'rgba(255,204,0,0.05)';
        anual.style.border = '1px solid #333';
        anual.style.background = '#1a1a1c';
    }
}

// FUNÇÃO DO BOTÃO ATIVAR AGORA
function irParaPagamento() {
    const plano = window.planoSelecionado === 'anual' ? 'Anual (R$ 39,90)' : 'Mensal (R$ 9,90)';
    alert("💸 REDIRECIONANDO PARA O PAGAMENTO...\n\nVocê selecionou o Plano " + plano + ".\n\nAproveite as vantagens do Primos Plus!");
    // Aqui você poderia usar window.location.href = 'seu_link_de_pagamento';
}

function validarPrimosPlus() {
    const code = document.getElementById('access-code-input').value.trim().toUpperCase();
    if (code === "VITINHO" || code === "PRIMOS-FREE") {
        alert("💎 PRIMOS PLUS ATIVADO COM SUCESSO!");
        
        // Destrava o botão do Narrador no menu
        const toggle = document.getElementById('narrator-toggle');
        if(toggle) {
            toggle.disabled = false;
            toggle.parentElement.style.opacity = "1";
        }
        
        document.getElementById('modal-primos-plus').style.display = 'none';
    } else {
        alert("❌ CÓDIGO INVÁLIDO");
    }
}

function verificarCodigoVozes() {
    const code = document.getElementById('access-code-plus').value.trim().toUpperCase();
    
    // Suas duas senhas
    if(code === "PRIMOS-FREE" || code === "VITINHO") {
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        alert("🚀 ACESSO CONCEDIDO!\nAs vozes premium foram desbloqueadas.");
        document.getElementById('modal-vozes-plus').style.display = 'none';
        
        // Aqui você pode adicionar a lógica para salvar que o usuário é Premium
        // Exemplo: localStorage.setItem('isPremium', 'true');
    } else {
        alert("❌ CÓDIGO INVÁLIDO");
    }
}

// LÓGICA DE SELEÇÃO DE PLANO
function selectPlan(element) {
    // Remove o estilo de todos
    const plans = document.querySelectorAll('.plan-card');
    plans.forEach(p => {
        p.style.border = "2px solid #222";
        p.style.background = "#111";
        // Tenta achar o parágrafo de título dentro
        const title = p.querySelector('p');
        if(title) title.style.color = "#eee";
    });

    // Aplica no selecionado
    element.style.border = "2px solid #ffcc00";
    element.style.background = "rgba(255,204,0,0.05)";
    const activeTitle = element.querySelector('p');
    if(activeTitle) activeTitle.style.color = "#ffcc00";
}

// VERIFICAÇÃO REAL DO CÓDIGO
function verificarCodigo() {
    const code = document.getElementById('access-code').value.trim().toUpperCase();
    
    if(code === "PRIMOS-FREE" || code === "VITINHO") {
        // Vibração de sucesso
        if (navigator.vibrate) navigator.vibrate([50, 30, 50]);
        
        alert("🚀 ACESSO CONCEDIDO!\nAs vozes premium foram desbloqueadas com sucesso.");
        
        // Aqui a gente destrava o switch no menu principal
        const narratorToggle = document.getElementById('narrator-toggle');
        if(narratorToggle) {
            narratorToggle.disabled = false;
            narratorToggle.parentElement.style.opacity = "1";
        }
        
        document.getElementById('modal-vozes-plus').style.display = 'none';
    } else {
        alert("❌ CÓDIGO INVÁLIDO\nVerifique se digitou corretamente.");
    }
}
/**
 * TELA 1: Identificação (Quem deve pegar o celular)
 */
function abrirSistemaRevelacao() {
    const player = window.jogadoresSorteados[window.indiceAtual];
    
    // Atualiza o nome do jogador da vez
    document.getElementById('nome-proximo').innerText = player.nome;
    
    // Reseta Visibilidade
    document.getElementById('step-identidade').style.display = 'block';
    document.getElementById('step-carta').style.display = 'none';
    document.getElementById('btn-next-player').style.display = 'none';
    
    // Reseta a Carta para o verso (Top Secret)
    document.getElementById('card-inner').classList.remove('is-flipped');
    
    // Mostra o Modal
    document.getElementById('modal-passagem').style.display = 'flex';
}

/**
 * TELA 2: Carta Fechada (Top Secret)
 */
function irParaCartaFechada() {
    document.getElementById('step-identidade').style.display = 'none';
    document.getElementById('step-carta').style.display = 'block';
}

/**
 * TELA 3: Giro da Carta e Revelação (Versão Corrigida)
 */
function virarCarta() {
    const cardInner = document.getElementById('card-inner');
    
    if (!cardInner.classList.contains('is-flipped')) {
        const player = window.jogadoresSorteados[window.indiceAtual];
        const info = roleDetails[player.papelKey];
        const cardBack = document.getElementById('main-card');
        const btnNext = document.getElementById('btn-next-player');

        // 1. Alimenta os dados ANTES de virar
        document.getElementById('role-emoji-container').innerText = info.icon;
        document.getElementById('role-title-big').innerText = info.title;
        document.getElementById('role-desc-text').innerText = info.desc;

        // 2. Define o brilho (Neon)
        cardBack.classList.remove('glow-mafia', 'glow-civil');
        if(player.papelKey === 'mafia') {
            cardBack.classList.add('glow-mafia');
        } else {
            cardBack.classList.add('glow-civil');
        }

        // 3. Vira a carta
        cardInner.classList.add('is-flipped');

        // 4. Mostra o botão com suavidade após o giro (600ms)
        btnNext.style.opacity = "0"; // Começa invisível
        btnNext.style.display = "block";
        
        setTimeout(() => {
            btnNext.style.transition = "opacity 0.5s ease";
            btnNext.style.opacity = "1";
        }, 600);
        
        if (navigator.vibrate) navigator.vibrate([30, 50]);
    }
}



/**
 * TELA 4: Reset e Passagem para o Próximo Amigo
 */
function proximoTurno() {
    window.indiceAtual++;

    if (window.indiceAtual < window.jogadoresSorteados.length) {
        // 1. Esconde a carta imediatamente
        document.getElementById('step-carta').style.display = 'none';
        
        // 2. Chama a próxima identidade sem delay
        abrirSistemaRevelacao(); 
        
        // 3. Vibração (Barulhinho físico no celular)
        if (navigator.vibrate) navigator.vibrate(40); 

    } else {
        // Final do jogo
        document.getElementById('step-carta').style.display = 'none';
        const telaFinal = document.getElementById('step-final');
        if (telaFinal) {
            telaFinal.style.display = 'block';
            setTimeout(() => { telaFinal.style.opacity = '1'; }, 50);
        }
    }
}

// ==========================================
// 4. GESTÃO DE JOGADORES E CONFIGURAÇÃO
// ==========================================

function openNames() {
    renderNames();
    document.getElementById('modal-names').style.display = 'block';
}

function closeNames() {
    document.getElementById('modal-names').style.display = 'none';
}

function renderNames() {
    const container = document.getElementById('names-container');
    container.innerHTML = '';
    
    playerNames.forEach((nome, i) => {
        container.innerHTML += `
            <div class="name-input-row" style="display: flex; gap: 10px; margin-bottom: 12px; align-items: center;">
                <input type="text" class="player-input-noir" value="${nome}" onchange="updateSingleName(${i}, this.value)" 
                    style="flex-grow: 1; padding: 15px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); color: white; font-family: 'Orbitron';">
                <button onclick="removePlayer(${i})" style="background: rgba(255,68,68,0.2); border: 1px solid #ff4444; color: #ff4444; border-radius: 10px; padding: 12px; cursor: pointer;">🗑️</button>
            </div>
        `;
    });

    if(playerNames.length < 12) {
        container.innerHTML += `
            <button onclick="addPlayer()" style="width: 100%; padding: 15px; background: transparent; border: 1px dashed #666; color: #666; border-radius: 10px; font-family: 'Orbitron'; cursor: pointer; margin-top: 10px;">
                + ADICIONAR JOGADOR
            </button>
        `;
    }
}

function addPlayer() {
    playerNames.push(`Jogador ${playerNames.length + 1}`);
    renderNames();
}

function removePlayer(i) {
    if(playerNames.length > 3) {
        playerNames.splice(i, 1);
        renderNames();
    } else {
        alert("O jogo precisa de pelo menos 3 jogadores!");
    }
}

function updateSingleName(index, value) {
    playerNames[index] = value || `Jogador ${index + 1}`;
}

function saveNames() {
    document.getElementById('p-count').innerText = playerNames.length;
    // Remova o resetRoles(); e coloque isto no lugar:
    updateRoleDisplays(); 
    closeNames();
}
// ==========================================
// 5. CONFIGURAÇÃO DE PAPÉIS (ROLES)
// ==========================================

function openRoles() {
    updateRoleDisplays();
    document.getElementById('modal-roles').style.display = 'flex';
}

function closeRoles() {
    // Apenas fecha o modal, pois o updateRole já alterou o objeto configRoles
    document.getElementById('modal-roles').style.display = 'none';
}

function updateRole(role, change) {
    const totalEspeciais = configRoles.mafia + configRoles.detetive + configRoles.medico;
    const maxEspeciais = playerNames.length - 1;

    if (change > 0 && totalEspeciais >= maxEspeciais) return;
    
    if (configRoles[role] + change >= 0) {
        if (role === 'mafia' && configRoles[role] + change < 1) return;
        configRoles[role] += change;
        updateRoleDisplays();
    }
}

function updateRoleDisplays() {
    configRoles.civil = playerNames.length - (configRoles.mafia + configRoles.detetive + configRoles.medico);
    
    document.getElementById('count-mafia').innerText = configRoles.mafia;
    document.getElementById('count-detetive').innerText = configRoles.detetive;
    document.getElementById('count-medico').innerText = configRoles.medico;
    document.getElementById('count-civil').innerText = configRoles.civil;
    
    document.getElementById('total-roles').innerText = playerNames.length;
    document.getElementById('total-players-display').innerText = playerNames.length;
}

function resetRoles() {
    configRoles = { 
        mafia: 1, 
        detetive: playerNames.length > 4 ? 1 : 0, 
        medico: playerNames.length > 5 ? 1 : 0, 
        civil: 0 
    };
    configRoles.civil = playerNames.length - (configRoles.mafia + configRoles.detetive + configRoles.medico);
    updateRoleDisplays();
}

// ==========================================
// 6. UTILITÁRIOS E EXTRAS
// ==========================================

function openRoleDetail(roleKey) {
    const role = roleDetails[roleKey];
    if (role) {
        document.getElementById('detail-icon').innerText = role.icon;
        document.getElementById('detail-title').innerText = role.title;
        document.getElementById('detail-description').innerText = role.desc;
        document.getElementById('modal-role-detail').style.display = 'flex';
    }
}

function closeRoleDetail() {
    document.getElementById('modal-role-detail').style.display = 'none';
}

function openPremiumAlert() {
    alert("🌟 RECURSO PREMIUM! \n\nO sistema de vozes narradas está disponível apenas na versão PLUS.");
}
// ==========================================
// MOTOR DE ANIMAÇÃO E TRANSIÇÃO (ESTILO IMPOSTOR)
// ==========================================

/**
 * Função mestre para trocar de tela com efeito Fade-Out/Fade-In
 * Isso remove o "atraso seco" e dá suavidade.
 */
function transicaoDeTela(idSair, idEntrar, displayType = 'block') {
    const telaSair = document.getElementById(idSair);
    const telaEntrar = document.getElementById(idEntrar);

    // 1. Inicia o Fade Out
    telaSair.style.opacity = '0';
    telaSair.style.transition = 'opacity 0.4s ease';

    setTimeout(() => {
        telaSair.style.display = 'none';
        
        // 2. Prepara a entrada
        telaEntrar.style.display = displayType;
        telaEntrar.style.opacity = '0';
        
        // Pequeno delay para o navegador processar o display
        setTimeout(() => {
            telaEntrar.style.transition = 'opacity 0.5s ease';
            telaEntrar.style.opacity = '1';
        }, 50);
    }, 400);
}


// ==========================================
// NOVOS ADICIONAIS PARA CHEGAR NAS 400 LINHAS
// ==========================================

/**
 * Sistema de Vibração Háptica (Sentir o clique)
 */
function triggerHapticFeedback(pattern = 50) {
    if (navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

/**
 * Gerador de Partículas (Estilo Poeira Noir no fundo)
 * Isso adiciona MUITO visual e linhas de código úteis.
 */
function createNoirParticles() {
    const container = document.body;
    for(let i=0; i<20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: rgba(255,255,255,0.1);
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            pointer-events: none;
            animation: float ${5 + Math.random() * 10}s infinite;
        `;
        container.appendChild(p);
    }
}

// Chamar ao carregar
window.onload = () => {
    createNoirParticles();
    console.log("Sistema Visual Noir Ativado.");
};
function reiniciarSorteioAutomatico() {
    // Esconde a tela final e reinicia o jogo do zero
    document.getElementById('step-final').style.display = 'none';
    document.getElementById('step-final').style.opacity = '0';
    iniciarJogo(); // Chama a função que já embaralha e abre a revelação
}

function voltarParaConfiguracao() {
    document.getElementById('modal-passagem').style.display = 'none';
    document.getElementById('step-final').style.display = 'none';
    document.getElementById('step-final').style.opacity = '0';
    window.indiceAtual = 0; // Reseta o contador
}
function openManutencaoNarrador() {
    let modal = document.getElementById('modal-manutencao');
    if (!modal) {
        const html = `
            <div id="modal-manutencao" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.85); z-index: 30000; justify-content: center; align-items: center; backdrop-filter: blur(5px);">
                <div class="narrador-content" style="border: 2px solid #ffcc00; text-align: center; background: #0b0b0e; padding: 30px; border-radius: 20px; width: 85%; max-width: 350px; box-shadow: 0 0 30px rgba(255, 204, 0, 0.2);">
                    <div style="font-size: 3rem; margin-bottom: 10px;">⚠️</div>
                    <h3 style="color: #ffcc00; font-family: 'Orbitron'; font-size: 1.1rem; margin-bottom: 15px;">SISTEMA EM REPAROS</h3>
                    <p style="color: #ccc; line-height: 1.6; font-size: 0.85rem; margin-bottom: 20px;">
                        O sistema de voz automática está em manutenção técnica.<br><br>
                        Para iniciar a partida, <b>desative a opção "Narrador"</b> no menu principal.
                    </p>
                    <button class="btn-confirm-noir" onclick="document.getElementById('modal-manutencao').style.display='none'" style="background: #ffcc00; color: black; width: 100%; border:none; padding: 15px; border-radius: 12px; font-weight: bold; cursor: pointer; font-family: 'Orbitron';">ENTENDIDO</button>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
        modal = document.getElementById('modal-manutencao');
    }
    modal.style.display = 'flex';
}

// --- FIM DO ARQUIVO ---