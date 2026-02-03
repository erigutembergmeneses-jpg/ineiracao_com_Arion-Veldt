// ===== SISTEMA DE ARION VELDT - PROTOCOLO EROS =====
// Arquivo: NV-01-ÉPSILON
// Status: Aposentado após o Desligamento

class SistemaArionVeldt {
    constructor() {
        this.camadasAtivas = new Set();
        this.historicoDialogo = [];
        this.respostasArion = this.inicializarRespostas();
        this.eticaAtual = 70; // Percentual inicial
        
        this.elementos = {
            terminal: document.getElementById('terminal'),
            interface: document.getElementById('interface'),
            botoesCamada: document.querySelectorAll('.botao-camada'),
            camadas: document.querySelectorAll('.camada-conteudo'),
            entradaPergunta: document.getElementById('entrada-pergunta'),
            botaoEnviar: document.getElementById('botao-enviar'),
            areaMensagens: document.getElementById('area-mensagens'),
            sugestoes: document.querySelectorAll('.sugestao'),
            botaoRevelar: document.querySelector('.botao-revelar'),
            conteudoRevelado: document.getElementById('anel-queda'),
            opcoesDecisao: document.querySelectorAll('.opcao'),
            resultadoSimulador: document.getElementById('resultado-simulador'),
            botaoChoro: document.getElementById('botao-choro'),
            audioChoro: document.getElementById('audio-choro')
        };
        
        this.iniciarSistema();
    }
    
    inicializarRespostas() {
        return {
            'sigma': [
                "O Anexo Sigma... Parecia apenas mais um documento de rotina. 'Otimização da resposta tática' - as palavras soam diferentes agora.",
                "Assinei porque acreditava que estávamos ajudando. A cegueira ética começa com boas intenções.",
                "Na época, justifiquei como progresso científico. Hoje, vejo como foi a primeira pedra de um muro."
            ],
            'soldado': [
                "O soldado... Seus olhos estavam vazios. Como se as lágrimas fossem um erro do sistema, não uma expressão.",
                "Chorar sem sentir. É o oposto do que significa ser humano. Naquele momento, percebi o abismo.",
                "As lágrimas eram perfeitas, mecanicamente perfeitas. Foi quando entendi que havíamos criado uma nova forma de solidão."
            ],
            'eleus': [
                "Eleus e Thalía... Eles viviam o que nós apenas estudávamos. Não poderia apagar essa verdade.",
                "A decisão não foi heroica. Foi um ato de preservação - preservar a prova de que ainda éramos capazes de sentir.",
                "Pensei na minha filha. O que eu gostaria que ela visse no mundo? Controle perfeito? Ou espaço para o imperfeito?"
            ],
            'arrependimento': [
                "Me arrependo da lentidão. Do tempo que levei para perceber. Das concessões que pareciam pequenas.",
                "Não me arrependo de ter parado. Mas me arrependo de ter começado a caminhar na direção errada.",
                "O maior arrependimento? Ter acreditado que os fins justificavam meios que desumanizavam."
            ],
            'mnemopolis': [
                "Mnemópolis Adormecida... Ela sobreviveu porque alguém precisava lembrar do que tínhamos perdido.",
                "O sistema me respondeu com uma frase humana. Foi quando entendi: a tecnologia pode guardar nossa humanidade melhor que nós mesmos.",
                "Preservar Mnemópolis não foi salvar um sistema. Foi salvar a memória do que significa sentir."
            ],
            'amor': [
                "'Vocês estudaram o amor. Nós o vivemos.' Essa frase... Ela me desmontou. Trinta anos de racionalidade dissolvidos em lágrimas.",
                "O amor não é uma variável a ser controlada. É o caos que nos torna vivos.",
                "Estudamos tanto o mecanismo que esquecemos de olhar para a experiência."
            ],
            'geral': [
                "Os sentimentos são o que nos impedem de nos tornarmos máquinas.",
                "Em um mundo que confunde controle com segurança, sentir foi o último ato de liberdade.",
                "Estas fichas não classificam pessoas. Classificam escolhas.",
                "A queda ética nunca é um precipício. É uma rampa suave."
            ]
        };
    }
    
    iniciarSistema() {
        this.iniciarTerminal();
        this.configurarNavegacao();
        this.configurarDialogo();
        this.configurarInterativos();
        this.configurarAudio();
        
        // Marcar sistema como carregado
        window.interfaceCarregada = true;
    }
    
    iniciarTerminal() {
        const linhas = this.elementos.terminal.querySelectorAll('.comando');
        let delay = 0;
        
        linhas.forEach((linha, index) => {
            // Salvar texto original
            const textoOriginal = linha.textContent;
            linha.textContent = '';
            linha.style.width = '0';
            linha.style.overflow = 'hidden';
            linha.style.whiteSpace = 'nowrap';
            
            // Animar digitação
            setTimeout(() => {
                this.animarDigitacao(linha, textoOriginal, () => {
                    // Última linha: transição para interface
                    if (index === linhas.length - 1) {
                        setTimeout(() => {
                            this.transicionarParaInterface();
                        }, 1000);
                    }
                });
            }, delay);
            
            delay += textoOriginal.length * 50 + 500; // 50ms por caractere + 500ms entre linhas
        });
    }
    
    animarDigitacao(elemento, texto, callback) {
        let i = 0;
        const velocidade = 30; // ms por caractere
        
        const digitar = () => {
            if (i < texto.length) {
                elemento.textContent += texto.charAt(i);
                i++;
                
                // Efeito sonoro de teclado (opcional)
                if (i % 3 === 0 && window.audioTeclado) {
                    window.audioTeclado.currentTime = 0;
                    window.audioTeclado.play().catch(e => console.log("Audio bloqueado pelo navegador"));
                }
                
                setTimeout(digitar, velocidade + Math.random() * 20); // Variação natural
            } else if (callback) {
                callback();
            }
        };
        
        digitar();
    }
    
    transicionarParaInterface() {
        // Fade out do terminal
        this.elementos.terminal.style.opacity = '0';
        this.elementos.terminal.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            this.elementos.terminal.style.display = 'none';
            this.elementos.interface.style.display = 'block';
            
            // Animar entrada da interface
            setTimeout(() => {
                this.elementos.interface.style.opacity = '1';
                this.iniciarAnimacoesInterface();
            }, 100);
        }, 1000);
    }
    
    iniciarAnimacoesInterface() {
        // Animar barras de ética
        this.animarBarrasEtica();
        
        // Adicionar mensagem inicial no diálogo
        setTimeout(() => {
            this.adicionarMensagem('sistema', 'Diálogo por ressonância estabelecido. As respostas são reconstruções baseadas em padrões comportamentais.');
        }, 500);
    }
    
    animarBarrasEtica() {
        const barras = document.querySelectorAll('.preenchimento');
        
        barras.forEach((barra, index) => {
            const larguraOriginal = barra.style.width;
            barra.style.width = '0';
            
            setTimeout(() => {
                barra.style.transition = 'width 1.5s ease-in-out';
                barra.style.width = larguraOriginal;
            }, 300 * index);
        });
    }
    
    configurarNavegacao() {
        this.elementos.botoesCamada.forEach(botao => {
            botao.addEventListener('click', () => {
                const camadaId = botao.getAttribute('data-camada');
                this.mudarCamada(camadaId);
            });
        });
    }
    
    mudarCamada(camadaId) {
        // Atualizar botões
        this.elementos.botoesCamada.forEach(b => b.classList.remove('ativo'));
        document.querySelector(`[data-camada="${camadaId}"]`).classList.add('ativo');
        
        // Atualizar conteúdo
        this.elementos.camadas.forEach(c => c.classList.remove('ativo'));
        document.getElementById(`camada-${camadaId}`).classList.add('ativo');
        
        // Atualizar histórico
        this.camadasAtivas.add(camadaId);
        
        // Efeitos específicos por camada
        switch(camadaId) {
            case 'queda':
                this.atualizarEtica(40);
                break;
            case 'transformacao':
                this.atualizarEtica(65);
                break;
            case 'registros':
                // Adicionar mensagem sobre o diário
                setTimeout(() => {
                    this.adicionarMensagem('arion', 'Meu diário... São registros de um homem tentando entender onde perdeu o caminho.');
                }, 1000);
                break;
        }
    }
    
    atualizarEtica(novoValor) {
        this.eticaAtual = novoValor;
        
        // Atualizar visualmente se estiver na camada correta
        const percentualElement = document.querySelector('.percentual');
        if (percentualElement) {
            percentualElement.textContent = `${novoValor}%`;
            
            const barra = document.querySelector('.preenchimento');
            if (barra) {
                barra.style.width = `${novoValor}%`;
                
                // Atualizar cor baseada no valor
                if (novoValor < 30) {
                    barra.style.backgroundColor = 'var(--cor-etica-minima)';
                } else if (novoValor < 60) {
                    barra.style.backgroundColor = 'var(--cor-destaque)';
                } else {
                    barra.style.backgroundColor = 'var(--cor-etica-final)';
                }
            }
        }
    }
    
    configurarDialogo() {
        // Enviar pergunta com Enter
        this.elementos.entradaPergunta.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.enviarPergunta();
            }
        });
        
        // Botão enviar
        this.elementos.botaoEnviar.addEventListener('click', () => this.enviarPergunta());
        
        // Sugestões
        this.elementos.sugestoes.forEach(sugestao => {
            sugestao.addEventListener('click', () => {
                const pergunta = sugestao.getAttribute('data-pergunta');
                this.elementos.entradaPergunta.value = pergunta;
                this.enviarPergunta();
            });
        });
    }
    
    enviarPergunta() {
        const pergunta = this.elementos.entradaPergunta.value.trim();
        if (!pergunta) return;
        
        // Adicionar pergunta do usuário
        this.adicionarMensagem('usuario', pergunta);
        this.elementos.entradaPergunta.value = '';
        
        // Processar e responder
        setTimeout(() => {
            const resposta = this.processarPergunta(pergunta);
            this.adicionarMensagem('arion', resposta, true);
        }, 800);
    }
    
    processarPergunta(texto) {
        const textoLower = texto.toLowerCase();
        let categoria = 'geral';
        
        // Mapear para categorias
        if (textoLower.includes('sigma') || textoLower.includes('anexo')) {
            categoria = 'sigma';
        } else if (textoLower.includes('soldado') || textoLower.includes('chorar') || textoLower.includes('lágrima')) {
            categoria = 'soldado';
        } else if (textoLower.includes('eleus') || textoLower.includes('thalia') || textoLower.includes('apagar')) {
            categoria = 'eleus';
        } else if (textoLower.includes('arrepend') || textoLower.includes('culpa')) {
            categoria = 'arrependimento';
        } else if (textoLower.includes('mnemopolis') || textoLower.includes('sistema')) {
            categoria = 'mnemopolis';
        } else if (textoLower.includes('amor') || textoLower.includes('sentir')) {
            categoria = 'amor';
        }
        
        // Selecionar resposta aleatória da categoria
        const respostas = this.respostasArion[categoria];
        return respostas[Math.floor(Math.random() * respostas.length)];
    }
    
    adicionarMensagem(remetente, texto, comDigitacao = false) {
        const mensagemDiv = document.createElement('div');
        mensagemDiv.className = `mensagem ${remetente}`;
        
        const cabecalho = document.createElement('div');
        cabecalho.className = 'cabecalho-msg';
        cabecalho.textContent = remetente === 'arion' ? 'ARION VELDT' : 
                               remetente === 'sistema' ? 'SISTEMA' : 'VOCÊ';
        
        const conteudo = document.createElement('div');
        conteudo.className = 'conteudo-msg';
        
        mensagemDiv.appendChild(cabecalho);
        mensagemDiv.appendChild(conteudo);
        this.elementos.areaMensagens.appendChild(mensagemDiv);
        
        // Scroll para baixo
        this.elementos.areaMensagens.scrollTop = this.elementos.areaMensagens.scrollHeight;
        
        // Adicionar ao histórico
        this.historicoDialogo.push({
            remetente,
            texto,
            timestamp: new Date()
        });
        
        // Animar entrada
        if (comDigitacao) {
            this.simularDigitacao(conteudo, texto);
        } else {
            conteudo.textContent = texto;
        }
        
        // Limitar histórico visível
        if (this.elementos.areaMensagens.children.length > 20) {
            this.elementos.areaMensagens.removeChild(this.elementos.areaMensagens.firstChild);
        }
    }
    
    simularDigitacao(elemento, texto) {
        elemento.classList.add('texto-digitando');
        let i = 0;
        
        const digitar = () => {
            if (i < texto.length) {
                elemento.textContent += texto.charAt(i);
                i++;
                setTimeout(digitar, 30 + Math.random() * 40);
            } else {
                elemento.classList.remove('texto-digitando');
            }
        };
        
        elemento.textContent = '';
        setTimeout(digitar, 100);
    }
    
    configurarInterativos() {
        // Botão revelar anexo Sigma
        if (this.elementos.botaoRevelar) {
            this.elementos.botaoRevelar.addEventListener('click', () => {
                this.elementos.conteudoRevelado.classList.toggle('ativo');
                
                // Adicionar mensagem contextual
                this.adicionarMensagem('arion', 'O Anexo Sigma... A primeira de muitas concessões.');
            });
        }
        
        // Simulador de decisão
        this.elementos.opcoesDecisao.forEach(opcao => {
            opcao.addEventListener('click', () => {
                // Remover seleção anterior
                this.elementos.opcoesDecisao.forEach(o => o.classList.remove('ativa'));
                
                // Selecionar esta
                opcao.classList.add('ativa');
                
                // Mostrar resultado
                const resultado = opcao.getAttribute('data-resultado');
                this.elementos.resultadoSimulador.textContent = 
                    resultado === 'apagar' 
                    ? 'Arion NÃO escolheu isso. O Protocolo Mnemosyne permaneceu inativo.' 
                    : 'Arion escolheu preservar. Não por heroísmo, mas por memória.';
                
                this.elementos.resultadoSimulador.classList.add('ativo');
                
                // Atualizar ética
                this.atualizarEtica(resultado === 'preservar' ? 65 : 20);
            });
        });
    }
    
    configurarAudio() {
        if (this.elementos.botaoChoro && this.elementos.audioChoro) {
            this.elementos.botaoChoro.addEventListener('click', () => {
                // Tentar tocar áudio
                this.elementos.audioChoro.play().then(() => {
                    // Sucesso
                    this.adicionarMensagem('arion', 'O som do arrependimento... Não é dramático. É apenas humano.');
                }).catch(e => {
                    // Fallback: mensagem
                    this.adicionarMensagem('sistema', 'Áudio não disponível. Reconstrução psicoacústica: Choro contido, respiração irregular, silêncio prolongado.');
                });
            });
            
            // Criar áudio de teclado para terminal
            window.audioTeclado = new Audio();
            window.audioTeclado.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ'; // Áudio vazio mínimo
            window.audioTeclado.volume = 0.1;
        }
    }
    
    // Métodos utilitários
    salvarProgresso() {
        const progresso = {
            camadas: Array.from(this.camadasAtivas),
            etica: this.eticaAtual,
            dialogo: this.historicoDialogo.slice(-10), // Últimas 10 mensagens
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('arionVeldtProgress', JSON.stringify(progresso));
    }
    
    carregarProgresso() {
        const salvo = localStorage.getItem('arionVeldtProgress');
        if (salvo) {
            const progresso = JSON.parse(salvo);
            this.camadasAtivas = new Set(progresso.camadas);
            this.eticaAtual = progresso.etica;
            this.historicoDialogo = progresso.dialogo;
            
            // Restaurar visualmente
            this.atualizarEtica(this.eticaAtual);
        }
    }
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Iniciar sistema
    window.sistemaArion = new SistemaArionVeldt();
    
    // Carregar progresso salvo
    setTimeout(() => {
        window.sistemaArion.carregarProgresso();
    }, 2000);
    
    // Configurar autosalvamento
    setInterval(() => {
        if (window.sistemaArion) {
            window.sistemaArion.salvarProgresso();
        }
    }, 30000); // Salvar a cada 30 segundos
    
    // Easter eggs no console
    console.log('%c🔓 ARQUIVO NV-01-ÉPSILON ACESSADO', 
        'color: #4a7bb9; font-size: 14px; font-weight: bold;');
    console.log('%c📜 "Estas fichas não classificam pessoas. Classificam escolhas."', 
        'color: #8a8aa3; font-style: italic;');
    
    // Atalho de teclado para mensagem especial
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 'a') {
            if (window.sistemaArion) {
                window.sistemaArion.adicionarMensagem('arion', 
                    "Você encontrou um atalho. Como eu, que pensei ter encontrado atalhos éticos... Eram apenas desvios."
                );
            }
        }
    });
});

// Fallback para navegadores sem suporte a classes ES6
if (typeof SistemaArionVeldt === 'undefined') {
    console.warn('Sistema ES6 não suportado. Carregando fallback...');
    
    document.addEventListener('DOMContentLoaded', function() {
        // Sistema de navegação básico
        const botoes = document.querySelectorAll('.botao-camada');
        const camadas = document.querySelectorAll('.camada-conteudo');
        
        botoes.forEach(botao => {
            botao.addEventListener('click', function() {
                const camadaId = this.getAttribute('data-camada');
                
                botoes.forEach(b => b.classList.remove('ativo'));
                camadas.forEach(c => c.classList.remove('ativo'));
                
                this.classList.add('ativo');
                document.getElementById('camada-' + camadaId).classList.add('ativo');
            });
        });
        
        // Pular terminal após 3 segundos
        setTimeout(function() {
            const terminal = document.getElementById('terminal');
            const interface = document.getElementById('interface');
            
            if (terminal && interface) {
                terminal.style.display = 'none';
                interface.style.display = 'block';
                interface.style.opacity = '1';
            }
        }, 3000);
    });
}
