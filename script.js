document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }


  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((element) => observer.observe(element));
  } else {
    reveals.forEach((element) => element.classList.add("visible"));
  }

  const quizData = [
    { question: "Qual país é conhecido pelos antigos monumentos do reino axumita?", answers: ["Somália", "Eritreia", "Etiópia", "Djibuti"], correct: 2 },
    { question: "Qual país possui o litoral continental mais extenso da África no oceano Índico?", answers: ["Etiópia", "Somália", "Eritreia", "Djibuti"], correct: 1 },
    { question: "Qual cidade eritreia recebeu o título de Patrimônio Mundial da UNESCO por seu Modernismo do século XX?", answers: ["Asmara", "Mogadíscio", "Adis Abeba", "Cartum"], correct: 0 },
    { question: "Qual lago em Djibuti está cerca de 155 metros abaixo do nível do mar?", answers: ["Lago Vitória", "Lago Turkana", "Lago Assal", "Lago Tana"], correct: 2 },
    { question: "A injera é um pão tradicional associado a qual país?", answers: ["Etiópia", "Somália", "Djibuti", "Eritreia"], correct: 0 },
    { question: "Qual prato é preparado com carne ou peixe, arroz e especiarias e é citado na gastronomia somali?", answers: ["Bariis", "Zigni", "Wat", "Maffé"], correct: 0 },
    { question: "Asmara é situada em qual ambiente natural da Eritreia?", answers: ["A costa do Índico", "A região dos grandes lagos", "Os planaltos", "A depressão do Danakil"], correct: 2 },
    { question: "Que povo nômade tradicionalmente vive em grande parte da região do país?", answers: ["Somali", "Zulu", "Maasai", "Himba"], correct: 0 },
    { question: "Qual país abriga o Parque Nacional das Montanhas Bale?", answers: ["Djibuti", "Somália", "Etiópia", "Eritreia"], correct: 2 },
    { question: "O porto de Djibuti é importante principalmente por sua posição próxima a quais vias marítimas?", answers: ["Mar Cáspio e Bósforo", "Mar Vermelho e golfo de Áden", "Golfo Pérsico e Índico", "Atlântico e Mediterrâneo"], correct: 1 },
    { question: "Qual característica geográfica está associada ao relevo da Eritreia?", answers: ["Somente florestas equatoriais", "Planaltos e planícies costeiras", "Grandes cordilheiras alpinas", "Deserto totalmente plano"], correct: 1 },
    { question: "Onde avança a península conhecida como Chifre da África?", answers: ["No mar Arábico", "No mar Mediterrâneo", "No oceano Atlântico", "No mar Negro"], correct: 0 }
  ];

  const quizContent = document.getElementById("quiz-content");
  if (!quizContent) return;

  const questionCounter = document.getElementById("question-counter");
  const progressPercent = document.getElementById("progress-percent");
  const progressBar = document.getElementById("progress-bar");
  const questionText = document.getElementById("question-text");
  const answersContainer = document.getElementById("answers");
  const feedback = document.getElementById("answer-feedback");
  const nextButton = document.getElementById("next-button");
  const scoreValue = document.getElementById("score-value");
  const quizResult = document.getElementById("quiz-result");
  const resultScore = document.getElementById("result-score");
  const resultMessage = document.getElementById("result-message");
  const restartButton = document.getElementById("restart-button");

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const item = quizData[currentQuestion];
    questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${quizData.length}`;
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressPercent.textContent = `${Math.round(progress)}%`;
    progressBar.style.width = `${progress}%`;
    questionText.textContent = item.question;
    feedback.textContent = "";
    answersContainer.innerHTML = "";
    nextButton.disabled = true;
    nextButton.textElement = nextButton.textContent;
    nextButton.textContent = currentQuestion === quizData.length - 1 ? "Ver resultado →" : "Próxima pergunta →";

    item.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      button.textContent = answer;
      button.addEventListener("click", () => selectAnswer(index, button));
      answersContainer.appendChild(button);
    });
  }

  function selectAnswer(index, selectedButton) {
    if (answered) return;
    answered = true;
    const item = quizData[currentQuestion];
    const buttons = answersContainer.querySelectorAll(".answer-button");

    buttons.forEach((button, buttonIndex) => {
      button.disabled = true;
      if (buttonIndex === item.correct) button.classList.add("correct");
    });

    if (index === item.correct) {
      score++;
      scoreValue.textContent = score;
      feedback.textContent = "Resposta correta!";
      feedback.style.color = "#477653";
    } else {
      selectedButton.classList.add("incorrect");
      feedback.textContent = `Resposta incorreta. A alternativa correta é: ${item.answers[item.correct]}.`;
      feedback.style.color = "#9a5544";
    }
    nextButton.disabled = false;
  }

  nextButton.addEventListener("click", () => {
    if (!answered) return;
    currentQuestion++;
    if (currentQuestion < quizData.length) {
      renderQuestion();
    } else {
      quizContent.hidden = true;
      quizResult.hidden = false;
      resultScore.textContent = `${score}/${quizData.length}`;
      if (score >= 10) resultMessage.textContent = "Excelente! Você conhece muito bem o Chifre da África.";
      else if (score >= 7) resultMessage.textContent = "Muito bom! Seu conhecimento sobre a região está sólido.";
      else resultMessage.textContent = "Continue explorando: cada país guarda muitas histórias para descobrir.";
    }
  });

  restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    scoreValue.textContent = "0";
    quizResult.hidden = true;
    quizContent.hidden = false;
    renderQuestion();
  });

  renderQuestion();
});