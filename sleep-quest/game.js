// Estado do jogo
const gameState = {
    currentLevel: 1,
    score: 0,
    stars: 0,
    health: 100,
    completedLevels: 0,
    totalLevels: 5
};

// Níveis do jogo
const levels = [
    {
        title: "O Relógio Biológico",
        lessons: [
            {
                title: "O que é Ritmo Circadiano?",
                content: "Nosso corpo opera com um sistema de temporização interno sofisticado, conhecido como <strong>ritmo circadiano</strong>. Este termo deriva do latim 'circa diem', que significa 'aproximadamente um dia'.<br><br>O comando central está no <strong>núcleo supraquiasmático</strong>, uma pequena região do hipotálamo que funciona como o maestro de uma orquestra, sincronizando todos os relógios periféricos espalhados pelo corpo."
            },
            {
                title: "A Dupla Regulação do Sono",
                content: "O sono humano é governado por dois processos:<br><br><strong>1. Processo Homeostático:</strong> Funciona como um medidor da necessidade de sono. Quanto mais tempo permanecemos acordados, maior a pressão para dormir, mediada pelo acúmulo de adenosina.<br><br><strong>2. Processo Circadiano:</strong> Determina quando devemos sentir sono e quando devemos estar alertas, independente de quanto tempo estivemos acordados."
            }
        ],
        quiz: {
            question: "O que significa 'circadiano' em latim?",
            options: [
                { text: "Ciclo de 12 horas", correct: false },
                { text: "Aproximadamente um dia", correct: true },
                { text: "Sempre ativo", correct: false },
                { text: "Relógio biológico", correct: false }
            ]
        },
        minigame: {
            type: "match",
            title: "Pareie os Conceitos",
            items: [
                { term: "Núcleo Supraquiasmático", definition: "Comando central do relógio biológico no hipotálamo" },
                { term: "Adenosina", definition: "Neuromodulador que se acumula durante a vigília" },
                { term: "Homeostático", definition: "Processo que mede a necessidade de sono" },
                { term: "Circadiano", definition: "Processo que determina quando devemos estar alertas" }
            ]
        }
    },
    {
        title: "O Gene CLOCK",
        lessons: [
            {
                title: "O Arquiteto Molecular",
                content: "O gene <strong>CLOCK</strong> (Circadian Locomotor Output Cycles Kaput) codifica uma proteína fundamental que pertence à família de fatores de transcrição.<br><br>Esta proteína forma um complexo heterodímero com outra proteína chamada <strong>BMAL1</strong>. O complexo CLOCK:BMAL1 representa o motor primário do relógio circadiano em nível molecular."
            },
            {
                title: "O Ciclo de 24 Horas",
                content: "Durante o dia biológico, o complexo CLOCK:BMAL1 está ativo e promove a transcrição dos genes <strong>PER</strong> (Period) e <strong>CRY</strong> (Cryptochrome).<br><br>As proteínas PER e CRY eventualmente migram de volta para o núcleo, onde inibem a atividade do próprio complexo CLOCK:BMAL1 que as produziu.<br><br>Este processo completo leva aproximadamente 24 horas, criando um ritmo molecular autossustentável."
            }
        ],
        quiz: {
            question: "Qual proteína se junta ao CLOCK para formar o complexo principal?",
            options: [
                { text: "PER", correct: false },
                { text: "CRY", correct: false },
                { text: "BMAL1", correct: true },
                { text: "Melatonina", correct: false }
            ]
        },
        minigame: {
            type: "sequence",
            title: "Ordene o Ciclo Circadiano",
            items: [
                { text: "CLOCK:BMAL1 ativo", order: 1 },
                { text: "Transcrição de PER e CRY", order: 2 },
                { text: "PER e CRY migram para o núcleo", order: 3 },
                { text: "Inibição de CLOCK:BMAL1", order: 4 },
                { text: "Degradação de PER e CRY", order: 5 },
                { text: "Ciclo recomeça", order: 6 }
            ]
        }
    },
    {
        title: "Luz e Sincronização",
        lessons: [
            {
                title: "A Luz como Sincronizador",
                content: "A luz é o sincronizador ambiental mais poderoso do ritmo circadiano humano, um conceito que em cronobiologia recebe o nome alemão de <strong>'zeitgeber'</strong> (literalmente, 'doador de tempo').<br><br>A luz é detectada por células ganglionares especializadas da retina que contêm um fotopigmento chamado <strong>melanopsina</strong>, particularmente sensível à luz azul."
            },
            {
                title: "Melatonina e Cortisol",
                content: "<strong>Melatonina:</strong> Hormônio da escuridão. Sua produção começa a aumentar aproximadamente 2 horas antes do horário habitual de sono, atinge um pico durante a madrugada e diminui pela manhã.<br><br><strong>Cortisol:</strong> Hormônio do despertar. Seus níveis são mínimos durante a noite e começam a subir nas primeiras horas da madrugada, atingindo um pico aproximadamente 30 minutos após o despertar."
            }
        ],
        quiz: {
            question: "Qual hormônio é conhecido como 'hormônio da escuridão'?",
            options: [
                { text: "Cortisol", correct: false },
                { text: "Adrenalina", correct: false },
                { text: "Melatonina", correct: true },
                { text: "Serotonina", correct: false }
            ]
        },
        minigame: {
            type: "drag-drop",
            title: "Organize o Dia Hormonal",
            items: [
                { time: "22h", hormone: "Melatonina ↑", description: "Início da produção" },
                { time: "02h", hormone: "Melatonina ↑↑", description: "Pico noturno" },
                { time: "06h", hormone: "Cortisol ↑", description: "Despertar" },
                { time: "08h", hormone: "Cortisol ↑↑", description: "Pico matinal" }
            ]
        }
    },
    {
        title: "Sono no Horário Errado",
        lessons: [
            {
                title: "Por que timing importa?",
                content: "Dormir 8 horas das 18h às 2h da manhã não é equivalente a dormir 8 horas das 22h às 6h da manhã!<br><br>Às 18h, o corpo ainda está em modo diurno. A temperatura corporal está elevada, a melatonina ainda não iniciou sua ascensão significativa, e o cortisol ainda não atingiu seus níveis noturnos mínimos."
            },
            {
                title: "Dessincronização Perigosa",
                content: "Quando você dorme fora de fase, ocorre uma <strong>dessincronização entre o relógio central cerebral e os relógios periféricos</strong> distribuídos pelos órgãos.<br><br>O fígado pode estar em 'modo noturno' enquanto o cérebro está em 'modo diurno'. Este desalinhamento está associado a resistência à insulina, maior risco de obesidade, elevação de marcadores inflamatórios e maior vulnerabilidade a doenças cardiovasculares."
            }
        ],
        quiz: {
            question: "O que acontece quando dormimos no horário errado?",
            options: [
                { text: "Nada, desde que durmamos 8 horas", correct: false },
                { text: "Dessincronização entre relógios central e periféricos", correct: true },
                { text: "Aumento da produção de melatonina", correct: false },
                { text: "Melhora do metabolismo", correct: false }
            ]
        },
        minigame: {
            type: "scenario",
            title: "Escolha o Melhor Horário",
            scenarios: [
                {
                    situation: "Você precisa dormir 8 horas. Qual horário é melhor para sua saúde?",
                    options: [
                        { text: "18h às 2h", correct: false, feedback: "❌ Horário errado! Seu corpo ainda está em modo diurno às 18h." },
                        { text: "22h às 6h", correct: true, feedback: "✅ Perfeito! Este é o horário biológico ideal para a maioria das pessoas." },
                        { text: "2h às 10h", correct: false, feedback: "❌ Muito tarde! Você perde o pico de sono profundo." }
                    ]
                }
            ]
        }
    },
    {
        title: "Cronotipos e Individualidade",
        lessons: [
            {
                title: "Matutinos vs Vespertinos",
                content: "Existem diferentes <strong>cronotipos</strong> no espectro humano:<br><br><strong>Matutinos ('cotovias'):</strong> Preferem dormir e acordar cedo, atingindo pico de desempenho pela manhã.<br><br><strong>Vespertinos ('corujas'):</strong> Preferem dormir e acordar tarde, com pico de desempenho à tarde e à noite.<br><br>Certos polimorfismos no gene CLOCK estão associados a tendências vespertinas e maior vulnerabilidade à insônia."
            },
            {
                title: "Jet Lag e Adaptação",
                content: "Quando viajamos rapidamente através de múltiplos fusos horários, nosso relógio circadiano interno permanece sincronizado com o fuso de origem.<br><br>A taxa de ressincronização é geralmente de aproximadamente <strong>1 hora por dia</strong>. Após uma viagem que cruza 6 fusos, o corpo pode levar cerca de 6 dias para se adaptar.<br><br>Viagens para oeste (atrasando o relógio) são mais fáceis do que para leste (adiantando o relógio)."
            }
        ],
        quiz: {
            question: "Qual é a taxa aproximada de ressincronização do relógio circadiano?",
            options: [
                { text: "30 minutos por dia", correct: false },
                { text: "1 hora por dia", correct: true },
                { text: "2 horas por dia", correct: false },
                { text: "Imediata", correct: false }
            ]
        },
        minigame: {
            type: "final-quiz",
            title: "Desafio Final: Mestre do Sono",
            questions: [
                {
                    question: "Onde fica o núcleo supraquiasmático?",
                    options: [
                        { text: "Coração", correct: false },
                        { text: "Hipotálamo", correct: true },
                        { text: "Fígado", correct: false },
                        { text: "Pulmões", correct: false }
                    ]
                },
                {
                    question: "Qual neurotransmissor se acumula durante a vigília?",
                    options: [
                        { text: "Dopamina", correct: false },
                        { text: "Serotonina", correct: false },
                        { text: "Adenosina", correct: true },
                        { text: "GABA", correct: false }
                    ]
                },
                {
                    question: "O que significa 'zeitgeber'?",
                    options: [
                        { text: "Relógio biológico", correct: false },
                        { text: "Doador de tempo", correct: true },
                        { text: "Ciclo de sono", correct: false },
                        { text: "Hormônio do sono", correct: false }
                    ]
                }
            ]
        }
    }
];

// Elementos DOM
const startScreen = document.getElementById('start-screen');
const levelScreen = document.getElementById('level-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const continueBtn = document.getElementById('continue-btn');
const nextLevelBtn = document.getElementById('next-level-btn');
const restartBtn = document.getElementById('restart-btn');
const menuBtn = document.getElementById('menu-btn');

// Inicialização
startBtn.addEventListener('click', startGame);
continueBtn.addEventListener('click', continueLesson);
nextLevelBtn.addEventListener('click', nextLevel);
restartBtn.addEventListener('click', restartGame);
menuBtn.addEventListener('click', goToMenu);

function startGame() {
    gameState.currentLevel = 1;
    gameState.score = 0;
    gameState.stars = 0;
    gameState.health = 100;
    gameState.completedLevels = 0;
    
    startScreen.classList.remove('active');
    levelScreen.classList.add('active');
    
    loadLevel(gameState.currentLevel);
    updateStats();
}

function loadLevel(levelNum) {
    const level = levels[levelNum - 1];
    
    // Atualiza título do nível
    document.getElementById('current-level').textContent = levelNum;
    document.getElementById('level-title').textContent = level.title;
    
    // Mostra primeira lição
    showLesson(0);
}

let currentLessonIndex = 0;

function showLesson(index) {
    const level = levels[gameState.currentLevel - 1];
    const lesson = level.lessons[index];
    
    currentLessonIndex = index;
    
    const lessonContent = document.getElementById('lesson-content');
    lessonContent.innerHTML = `
        <div class="lesson-card">
            <h4>${lesson.title}</h4>
            <p>${lesson.content}</p>
        </div>
    `;
    
    // Se houver mais lições, mostra botão continuar
    if (index < level.lessons.length - 1) {
        continueBtn.textContent = '➡️ Próxima Lição';
        continueBtn.classList.remove('hidden');
        nextLevelBtn.classList.add('hidden');
    } else {
        // Última lição, mostra quiz
        continueBtn.textContent = '❓ Iniciar Quiz';
        continueBtn.classList.remove('hidden');
        nextLevelBtn.classList.add('hidden');
    }
}

function continueLesson() {
    const level = levels[gameState.currentLevel - 1];
    
    if (currentLessonIndex < level.lessons.length - 1) {
        showLesson(currentLessonIndex + 1);
    } else {
        // Iniciar quiz
        showQuiz();
    }
}

function showQuiz() {
    const level = levels[gameState.currentLevel - 1];
    const quiz = level.quiz;
    
    document.getElementById('lesson-content').classList.add('hidden');
    document.getElementById('quiz-content').classList.remove('hidden');
    document.getElementById('minigame-content').classList.add('hidden');
    
    document.getElementById('question-text').textContent = quiz.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    quiz.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = option.text;
        btn.onclick = () => checkAnswer(option.correct, btn);
        optionsContainer.appendChild(btn);
    });
    
    continueBtn.classList.add('hidden');
}

function checkAnswer(isCorrect, button) {
    if (isCorrect) {
        button.classList.add('correct');
        gameState.score += 100;
        gameState.health = Math.min(100, gameState.health + 10);
        setTimeout(() => {
            showMinigame();
        }, 1000);
    } else {
        button.classList.add('wrong');
        gameState.health = Math.max(0, gameState.health - 20);
        if (gameState.health <= 0) {
            gameOver();
        }
    }
    
    // Desabilita todos os botões
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
    });
    
    updateStats();
}

function showMinigame() {
    const level = levels[gameState.currentLevel - 1];
    const minigame = level.minigame;
    
    document.getElementById('quiz-content').classList.add('hidden');
    document.getElementById('minigame-content').classList.remove('hidden');
    
    let minigameHTML = `<h3>${minigame.title}</h3>`;
    
    switch(minigame.type) {
        case 'match':
            minigameHTML += '<p>Pareie os termos com suas definições:</p>';
            minigameHTML += '<div class="matching-game">';
            minigame.items.forEach((item, index) => {
                minigameHTML += `<div class="match-item">${item.term}</div>`;
            });
            minigameHTML += '</div>';
            break;
            
        case 'sequence':
            minigameHTML += '<p>Ordene os eventos corretamente:</p>';
            const shuffled = [...minigame.items].sort(() => Math.random() - 0.5);
            minigameHTML += '<div class="sequence-game">';
            shuffled.forEach((item, index) => {
                minigameHTML += `<div class="sequence-item">${item.text}</div>`;
            });
            minigameHTML += '</div>';
            break;
            
        case 'scenario':
            minigameHTML += `<p>${minigame.scenarios[0].situation}</p>`;
            minigameHTML += '<div class="scenario-options">';
            minigame.scenarios[0].options.forEach((option, index) => {
                minigameHTML += `
                    <button class="option-btn scenario-btn" onclick="checkScenario(${index})">
                        ${option.text}
                    </button>
                `;
            });
            minigameHTML += '</div>';
            break;
            
        case 'final-quiz':
            minigameHTML += '<p>Responda todas as questões para completar o jogo!</p>';
            minigameHTML += '<div class="final-quiz">';
            minigame.questions.forEach((q, idx) => {
                minigameHTML += `
                    <div class="quiz-question">
                        <h4>${idx + 1}. ${q.question}</h4>
                        <div class="options-container">
                            ${q.options.map((opt, i) => 
                                `<button class="option-btn" onclick="checkFinalAnswer(${idx}, ${i})">${opt.text}</button>`
                            ).join('')}
                        </div>
                    </div>
                `;
            });
            minigameHTML += '</div>';
            break;
    }
    
    document.getElementById('minigame-content').innerHTML = minigameHTML;
    
    // Para minigames simples, completa automaticamente
    if (['match', 'sequence'].includes(minigame.type)) {
        setTimeout(() => {
            completeLevel();
        }, 2000);
    }
}

function checkScenario(index) {
    const level = levels[gameState.currentLevel - 1];
    const scenario = level.minigame.scenarios[0];
    const option = scenario.options[index];
    
    alert(option.feedback);
    
    if (option.correct) {
        gameState.score += 150;
        gameState.stars += 1;
        completeLevel();
    } else {
        gameState.health -= 15;
        updateStats();
    }
}

function checkFinalAnswer(questionIdx, optionIdx) {
    const level = levels[gameState.currentLevel - 1];
    const question = level.minigame.questions[questionIdx];
    const option = question.options[optionIdx];
    
    const buttons = document.querySelectorAll(`.quiz-question:nth-child(${questionIdx + 1}) .option-btn`);
    buttons.forEach(btn => btn.disabled = true);
    
    if (option.correct) {
        buttons[optionIdx].classList.add('correct');
        gameState.score += 50;
    } else {
        buttons[optionIdx].classList.add('wrong');
    }
    
    updateStats();
    
    // Verifica se todas as questões foram respondidas
    const allAnswered = Array.from(document.querySelectorAll('.quiz-question')).every(q => 
        q.querySelector('.option-btn[disabled]')
    );
    
    if (allAnswered) {
        setTimeout(() => {
            gameState.stars += 5;
            completeLevel();
        }, 1500);
    }
}

function completeLevel() {
    gameState.completedLevels++;
    gameState.stars += 2;
    
    document.getElementById('minigame-content').classList.add('hidden');
    document.getElementById('lesson-content').classList.remove('hidden');
    
    const completionHTML = `
        <div class="lesson-card" style="text-align: center; padding: 40px;">
            <h2 style="color: #4ecdc4; margin-bottom: 20px;">🎉 Nível Concluído!</h2>
            <p style="font-size: 1.2em; margin-bottom: 20px;">Você aprendeu sobre ${levels[gameState.currentLevel - 1].title}</p>
            <div style="display: flex; justify-content: center; gap: 30px; margin: 20px 0;">
                <div style="text-align: center;">
                    <div style="font-size: 2em; color: #ffd700; margin-bottom: 5px;">${gameState.score}</div>
                    <div>Pontos</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 2em; color: #ffd700; margin-bottom: 5px;">⭐ ${gameState.stars}</div>
                    <div>Estrelas</div>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('lesson-content').innerHTML = completionHTML;
    
    if (gameState.currentLevel < gameState.totalLevels) {
        nextLevelBtn.textContent = '🌟 Próximo Nível';
    } else {
        nextLevelBtn.textContent = '🏆 Finalizar Jogo';
    }
    
    nextLevelBtn.classList.remove('hidden');
    updateStats();
}

function nextLevel() {
    gameState.currentLevel++;
    
    if (gameState.currentLevel > gameState.totalLevels) {
        showResults();
    } else {
        nextLevelBtn.classList.add('hidden');
        loadLevel(gameState.currentLevel);
    }
}

function showResults() {
    levelScreen.classList.remove('active');
    resultScreen.classList.add('active');
    
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('final-stars').textContent = gameState.stars;
    
    // Atualiza estatísticas gerais
    document.getElementById('total-score').textContent = gameState.score;
    document.getElementById('stars-earned').textContent = `${gameState.stars}/25`;
    document.getElementById('levels-completed').textContent = `${gameState.completedLevels}/${gameState.totalLevels}`;
}

function restartGame() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}

function goToMenu() {
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}

function gameOver() {
    alert('⚠️ Seu nível de energia chegou a zero! Descanse e tente novamente.');
    restartGame();
}

function updateStats() {
    document.getElementById('total-score').textContent = gameState.score;
    document.getElementById('stars-earned').textContent = `${gameState.stars}/25`;
    document.getElementById('levels-completed').textContent = `${gameState.completedLevels}/${gameState.totalLevels}`;
    
    // Atualiza barra de saúde
    const healthFill = document.getElementById('health-fill');
    healthFill.style.width = `${gameState.health}%`;
    
    // Muda cor baseado na saúde
    if (gameState.health > 60) {
        healthFill.style.background = 'linear-gradient(90deg, #4ecdc4, #ffd700)';
    } else if (gameState.health > 30) {
        healthFill.style.background = 'linear-gradient(90deg, #ffd700, #ffaa00)';
    } else {
        healthFill.style.background = 'linear-gradient(90deg, #ffaa00, #ff6b6b)';
    }
}

// Inicializa estatísticas
updateStats();