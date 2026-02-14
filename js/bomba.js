/**
 * 💣 BOMB SQUAD CORE ENGINE - FULL VERSION
 * Desenvolvido para: Elite Gaming Experience
 */

// ==========================================
// 1. ESTADO GLOBAL E MEMÓRIA
// ==========================================
// Carrega os jogadores salvos ou inicia um array vazio
let players = JSON.parse(localStorage.getItem('bomb_players')) || [];
let selectedCategory = "GERAL";
let gameActive = false;

// Inicializa a interface assim que o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    console.log("Sistema Bomb Squad carregado. Unidades prontas.");
});

// ==========================================
// 2. GERENCIAMENTO DE JOGADORES (MODAL)
// ==========================================

function openPlayerModal() {
    const modal = document.getElementById('player-modal');
    modal.classList.remove('hidden');
    // Foca no input automaticamente para agilizar a digitação
    document.getElementById('new-player-name').focus();
}

function closeModal() {
    document.getElementById('player-modal').classList.add('hidden');
}

function addPlayer() {
    const input = document.getElementById('new-player-name');
    const name = input.value.trim().toUpperCase();

    if (name === "") return;

    // Evita duplicados
    if (players.includes(name)) {
        alert("ESTE ALUNO JÁ ESTÁ NA LISTA!");
        return;
    }

    players.push(name);
    input.value = ""; // Limpa o campo
    updateUI();
}

function removePlayer(index) {
    players.splice(index, 1);
    updateUI();
}

/**
 * Salva a lista permanentemente no navegador
 */
function saveAndClose() {
    if (players.length < 2) {
        alert("⚠️ REGISTRE PELO MENOS 2 ALUNOS PARA SALVAR A OPERAÇÃO!");
        return;
    }

    localStorage.setItem('bomb_players', JSON.stringify(players));
    
    // Feedback visual de sucesso no botão
    const btn = document.querySelector('.btn-save-list');
    if (btn) {
        const originalText = btn.innerText;
        btn.innerText = "✅ DADOS SALVOS";
        btn.style.background = "#28a745";
        btn.style.boxShadow = "0 0 20px rgba(40, 167, 69, 0.4)";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
            btn.style.boxShadow = "";
            closeModal();
        }, 1000);
    } else {
        closeModal();
    }
}

// ==========================================
// 3. SISTEMA DE CATEGORIAS E BLOQUEIO PLUS
// ==========================================

function openCategories() {
    document.getElementById('category-modal').classList.remove('hidden');
}

function closeCategories() {
    document.getElementById('category-modal').classList.add('hidden');
}

/**
 * Gerencia a seleção de temas e o bloqueio para não-assinantes
 */
function selectCategory(name, element) {
    // Se o elemento tiver a classe 'locked', barramos o acesso
    if (element.classList.contains('locked')) {
        openPlus();
        return;
    }

    // Remove destaque de todas as categorias
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
    });

    // Destaca a selecionada
    element.classList.add('active');
    selectedCategory = name;

    // Atualiza o card principal na Home
    const displayValue = document.querySelector('.glass-card .color-red');
    if (displayValue) {
        displayValue.innerText = name;
    }

    // Fecha o modal com um pequeno delay para o usuário ver a seleção
    setTimeout(closeCategories, 400);
}

// ==========================================
// 4. MODAL PRIMOS PLUS (OFERTA)
// ==========================================

function openPlus() {
    document.getElementById('plus-modal').classList.remove('hidden');
}

function closePlus() {
    document.getElementById('plus-modal').classList.add('hidden');
}

// ==========================================
// 5. MODAL DE AJUDA (CARROSSEL DE SLIDES)
// ==========================================

function openHelp() {
    document.getElementById('help-modal').classList.remove('hidden');
    showSlide(1); 
}

function closeHelp() {
    document.getElementById('help-modal').classList.add('hidden');
}

function showSlide(n) {
    const slides = document.querySelectorAll('.help-slide');
    const dots = document.querySelectorAll('.dot');
    
    // Reset de estado
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    // Ativa slide e bolinha correspondente
    const target = document.getElementById(`slide-${n}`);
    if (target) target.classList.add('active');
    if (dots[n-1]) dots[n-1].classList.add('active');
}

// ==========================================
// 6. ATUALIZAÇÃO SINCRONIZADA DA UI
// ==========================================

function updateUI() {
    const countEl = document.getElementById('player-count');
    const listContainer = document.getElementById('player-list-render');

    if (countEl) countEl.innerText = players.length;

    if (listContainer) {
        if (players.length === 0) {
            listContainer.innerHTML = `<p style="color:#666; text-align:center; margin-top:20px; font-size:0.8rem; font-family:'Michroma'">NENHUM ALUNO ADICIONADO</p>`;
            return;
        }

        listContainer.innerHTML = players.map((p, i) => `
            <div class="player-item">
                <div class="player-info">
                    <span class="player-index">#${(i + 1).toString().padStart(2, '0')}</span>
                    <span class="player-name-text">${p}</span>
                </div>
                <button class="delete-icon-btn" onclick="removePlayer(${i})" title="Remover">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `).join('');
    }
}

// ==========================================
// 7. INICIALIZAÇÃO DO JOGO (ENGINE START)
// ==========================================

function startGame() {
    if (players.length < 2) {
        alert("⚠️ ERRO DE SEGURANÇA: Mínimo de 2 alunos necessário para iniciar a bomba.");
        return;
    }

    // Feedback de carregamento
    const startBtn = document.querySelector('.btn-ignite');
    startBtn.innerText = "CARREGANDO DESAFIOS...";
    startBtn.style.opacity = "0.7";

    setTimeout(() => {
        console.log(`Iniciando Jogo: Categoria ${selectedCategory} | Jogadores: ${players.length}`);
        
        // Aqui chamaremos a função da bomba (que faremos a seguir)
        // Por enquanto, apenas o alerta de sucesso
        alert(`💣 MISSÃO INICIADA!\nTema: ${selectedCategory}\nBoa sorte, alunos!`);
        
        startBtn.innerHTML = `<span class="fire-emoji">🔥</span> INICIAR OPERAÇÃO`;
        startBtn.style.opacity = "1";
    }, 1200);
}

// Evento de teclado para adicionar com Enter
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const input = document.getElementById('new-player-name');
        if (document.activeElement === input) {
            addPlayer();
        }
    }
});