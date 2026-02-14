function simularLoading() {
        let progresso = 0;
        const barra = document.getElementById('progress-bar');
        const status = document.getElementById('status-text');
        const telaLoading = document.getElementById('loading-screen');

        const mensagens = [
            "CONECTANDO AO SERVIDOR...",
            "CARREGANDO ASSETS...",
            "PREPARANDO MINIGAMES...",
            "PRONTO!"
        ];

        const intervalo = setInterval(() => {
            progresso += Math.random() * 15;
            
            if (progresso > 100) {
                progresso = 100;
                clearInterval(intervalo);
                
                // Esconde a tela de loading
                setTimeout(() => {
                    telaLoading.style.opacity = '0';
                    setTimeout(() => {
                        telaLoading.style.display = 'none';
                    }, 500);
                }, 500);
            }

            barra.style.width = progresso + "%";
            
            // Muda o texto conforme o progresso
            if (progresso < 30) status.innerText = mensagens[0];
            else if (progresso < 60) status.innerText = mensagens[1];
            else if (progresso < 90) status.innerText = mensagens[2];
            else status.innerText = mensagens[3];

        }, 200);
    }

    // Inicia o loading assim que a página abre
    window.onload = simularLoading;