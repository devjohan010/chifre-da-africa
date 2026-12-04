document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector("[data-country-quiz]");
  if (!card) return;

  const country = card.dataset.countryQuiz;
  const quizzes = {
    somalia: [
      ["Qual é a capital da Somália?", ["Hargeisa", "Mogadíscio", "Asmara", "Adis Abeba"], 1, "Mogadíscio é a maior cidade e a capital do país."],
      ["Qual oceano banha a maior parte da costa somali?", ["Atlântico", "Índico", "Pacífico", "Ártico"], 1, "A costa da Somália se estende ao longo do oceano Índico."],
      ["Qual língua é oficial junto ao árabe na Somália?", ["Amárico", "Somali", "Tigrínia", "Suaíli"], 1, "O somali e o árabe são as línguas oficiais."],
      ["Qual atividade tradicional é central para a vida rural somali?", ["Pecuária", "Indústria automobilística", "Mineração de diamantes", "Viticultura"], 0, "A criação de camelos, cabras e ovinos é historicamente central."],
      ["Como é chamado o pão tradicional somali mencionado no site?", ["Injera", "Canjeero", "Zigni", "Tortilha"], 1, "O canjeero é um pão tradicional consumido no café da manhã."],
      ["Qual porto de Mogadíscio possui importância comercial?", ["Porto de Djibuti", "Porto de Mogadíscio", "Porto de Massawa", "Porto de Berbera"], 1, "O porto da capital é um importante ponto de comércio e transporte."],
      ["Qual tradição cultural somali é especialmente valorizada?", ["Poesia", "Ópera", "Escultura clássica", "Tauromaquia"], 0, "A poesia tem grande valor social e político na cultura somali."],
      ["Em que ano a Somália declarou independência da República Somali?", ["1952", "1960", "1974", "1991"], 1, "O país tornou-se independente em 1960, após a união dos territórios somalis."],
      ["Qual sistema alimentar combina arroz, especiarias e carne ou peixe?", ["Bariis", "Wat", "Zigni", "Fah-fah"], 0, "O bariis é um arroz aromatizado usado em diferentes receitas somalis."],
      ["Qual moeda é usada na Somália?", ["Birr", "Nakfa", "Franco do Djibuti", "Xelim somali"], 3, "A moeda oficial é o xelim somali."]
    ],
    etiopia: [
      ["Qual é a capital da Etiópia?", ["Asmara", "Adis Abeba", "Mogadíscio", "Djibuti"], 1, "Adis Abeba é a capital e sede da União Africana."],
      ["Qual civilização antiga teve centro em Aksum?", ["Império axumita", "Império Mali", "Reino de Gana", "Império Songai"], 0, "Aksum foi o centro de um importante reino comercial da Antiguidade tardia."],
      ["Qual calendário etíope possui 13 meses?", ["Calendário gregoriano", "Calendário lunar islâmico", "Calendário etíope", "Calendário japonês"], 2, "O calendário etíope possui doze meses de 30 dias e um mês menor."],
      ["Qual pão achatado é típico da culinária etíope?", ["Injera", "Naan", "Baguete", "Canjeero"], 0, "A injera é feita de teff ou outras farinhas fermentadas."],
      ["Qual gíria geográfica concentra o Parque Nacional das Montanhas Bale?", ["Distrito de Bale", "Vale do Nilo Azul", "Costa vermelha", "Planície somali"], 0, "O parque fica nas Montanhas Bale, no sudeste do país."],
      ["Qual moeda etíope é usada atualmente?", ["Dólar", "Birr", "Xelim", "Nakfa"], 1, "A moeda oficial é o birr etíope."],
      ["Qual atividade permanece central na economia etíope?", ["Agricultura", "Exploração espacial", "Construção naval oceânica", "Extrativismo ártico"], 0, "A agricultura emprega grande parte da população."],
      ["Qual é um dos principais destinos turísticos religiosos do norte?", ["Lalibela", "Timbuktu", "Cartago", "Zanzibar"], 0, "Lalibela é conhecida pelas igrejas rupestres medievais."],
      ["Qual rio conhecido nasce no planalto etíope?", ["Nilo Azul", "Rio Reno", "Rio Sena", "Rio Danúbio"], 0, "O Nilo Azul nasce no Lago Tana e recebe grandes volumes vindos da Etiópia."],
      ["Quando a Etiópia se tornou uma república federal atual após a queda do regime socialista?", ["1945", "1960", "1991", "2005"], 2, "O período republicano federal foi consolidado após 1991, com a aprovação da atual Constituição em 1995."]
    ],
    eritrea: [
      ["Qual é a capital da Eritreia?", ["Asmara", "Mogadíscio", "Adis Abeba", "Djibuti"], 0, "Asmara é a capital e maior cidade da Eritreia."],
      ["Qual porto histórico fica no mar Vermelho?", ["Massawa", "Alexandria", "Mombaça", "Berbera"], 0, "Massawa é um importante porto na costa eritreia."],
      ["Qual título da UNESCO está ligado a Asmara?", ["Cidade Modernista", "Capital Amazônica", "Reserva Marinha", "Parque Nacional"], 0, "Asmara foi inscrita como patrimônio pela arquitetura modernista."],
      ["Qual língua é oficialmente utilizada pela Eritreia em seus serviços públicos?", ["Somente inglês", "Somente francês", "Não possui língua oficial única declarada", "Somente árabe"], 2, "O Estado reconhece de forma prática a convivência de várias línguas; não adota uma única língua oficial nacional declarada."],
      ["Qual é a moeda da Eritreia?", ["Nakfa", "Birr", "Xelim", "Franco"], 0, "A moeda oficial é o nakfa."],
      ["O relevo eritreu combina quais ambientes principais?", ["Planaltos e planícies costeiras", "Tundra e taiga", "Savanas polares", "Florestas alpinas"], 0, "Planaltos elevados descem em direção às planícies costeiras."],
      ["Qual prato combina carne ou legumes em molho picante?", ["Zigni", "Bariis", "Fah-fah", "Injera"], 0, "Zigni é um guisado condimentado comum na Eritreia e Etiópia."],
      ["A Eritreia conquistou independência da Etiópia em que ano?", ["1961", "1974", "1993", "2001"], 2, "A independência foi formalmente reconhecida em 1993."],
      ["Qual mar limita a Eritreia a leste?", ["Mar Vermelho", "Mar Morto", "Mar Negro", "Mar Celta"], 0, "A costa eritreia fica no mar Vermelho."],
      ["Qual é uma atividade econômica histórica e atual da costa eritreia?", ["Pesca", "Extração de vinho", "Silvicultura ártica", "Fabricação de trens"], 0, "Pesca e comércio portuário têm importância regional."]
    ],
    djibuti: [
      ["Qual é a capital de Djibuti?", ["Djibuti", "Asmara", "Hargeisa", "Adis Abeba"], 0, "A cidade de Djibuti é a capital homônima do país."],
      ["Qual lago djibutiano é uma depressão muito baixa?", ["Lago Assal", "Lago Tana", "Lago Vitória", "Lago Turkana"], 0, "O Lago Assal fica cerca de 155 metros abaixo do nível do mar."],
      ["Quais grupos representam parcelas importantes da população?", ["Afars e issas", "Maasai e zulu", "Xhosa e zulus", "Berberes e ibos"], 0, "Afars e issas são os principais grupos sociais da população."],
      ["Qual é a moeda de Djibuti?", ["Birr", "Nakfa", "Franco djibutiense", "Xelim somali"], 2, "A moeda oficial é o franco djibutiense."],
      ["Qual atividade é mais importante para a economia nacional?", ["Serviços portuários", "Produção de automóveis", "Silvicultura tropical", "Indústria cinematográfica"], 0, "Portos e serviços de trânsito são essenciais para a economia."],
      ["O golfo de Áden fica em qual direção em relação ao país?", ["Ao sul", "Ao norte", "Ao oeste", "Ao leste interno"], 0, "Djibuti fica no extremo sul do mar Vermelho e nordeste do golfo de Áden."],
      ["Qual prato combina carne, vegetais e especiarias com frequência em Djibuti?", ["Fah-fah", "Sushi", "Feijoada", "Haggis"], 0, "Fah-fah é uma sopa local robusta com carne e especiarias."],
      ["Qual mar fica a nordeste de Djibuti?", ["Mar Vermelho", "Mar Negro", "Mar do Norte", "Mar Cáspio"], 0, "Djibuti está situada próxima ao mar Vermelho e ao golfo de Áden."],
      ["A importância geopolítica de Djibuti está ligada a quais caminhos?", ["Rota entre mar Vermelho e golfo de Áden", "Rota transsiberiana", "Rota panamericana", "Rota polar"], 0, "Sua posição liga rotas comerciais do mar Vermelho ao oceano Índico."],
      ["Qual data marcou a independência de Djibuti da França?", ["1977", "1960", "1991", "1993"], 0, "Djibuti tornou-se independente da França em 27 de junho de 1977."]
    ]
  };

  const data = quizzes[country];
  let index = 0;
  let score = 0;
  let answered = false;

  const counter = document.getElementById("country-question-counter");
  const percent = document.getElementById("country-progress-percent");
  const bar = document.getElementById("country-progress-bar");
  const question = document.getElementById("country-question");
  const answers = document.getElementById("country-answers");
  const feedback = document.getElementById("country-feedback");
  const next = document.getElementById("country-next");
  const scoreEl = document.getElementById("country-score-value");
  const content = document.getElementById("country-quiz-content");
  const result = document.getElementById("country-result");
  const resultScore = document.getElementById("country-result-score");
  const resultText = document.getElementById("country-result-text");
  const restart = document.getElementById("country-restart");

  function render() {
    if (!data) return;
    answered = false;
    const item = data[index];
    counter.textContent = `Pergunta ${index + 1} de ${data.length}`;
    const progress = ((index + 1) / data.length) * 100;
    percent.textContent = `${Math.round(progress)}%`;
    bar.style.width = `${progress}%`;
    question.textContent = item[0];
    feedback.textContent = "";
    feedback.style.color = "";
    answers.innerHTML = "";
    next.disabled = true;
    next.textContent = index === data.length - 1 ? "Ver resultado →" : "Próxima pergunta →";

    item[1].forEach((text, answerIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "country-answer";
      button.textContent = text;
      button.addEventListener("click", () => selectAnswer(answerIndex, button));
      answers.appendChild(button);
    });
  }

  function selectAnswer(answerIndex, selected) {
    if (answered) return;
    answered = true;
    const item = data[index];
    const buttons = answers.querySelectorAll(".country-answer");
    buttons.forEach((button, i) => {
      button.disabled = true;
      if (i === item[2]) button.classList.add("correct");
    });

    if (answerIndex === item[2]) {
      score++;
      scoreEl.textContent = score;
      feedback.textContent = `Correto. ${item[3]}`;
      feedback.style.color = "#477653";
    } else {
      selected.classList.add("incorrect");
      feedback.textContent = `Incorreto. ${item[3]} Resposta correta: ${item[1][item[2]]}.`;
      feedback.style.color = "#9a5544";
    }
    next.disabled = false;
  }

  next.addEventListener("click", () => {
    if (!answered) return;
    index++;
    if (index < data.length) render();
    else {
      content.hidden = true;
      result.hidden = false;
      resultScore.textContent = `${score}/10`;
      resultText.textContent = score >= 8 ? "Excelente! Você dominou os principais conhecimentos sobre este país." : score >= 5 ? "Bom resultado. Você já conhece bastante sobre o país." : "Continue explorando a página e tente novamente.";
    }
  });

  restart.addEventListener("click", () => {
    index = 0;
    score = 0;
    scoreEl.textContent = "0";
    result.hidden = true;
    content.hidden = false;
    render();
  });

  render();

  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.innerHTML = '<button type="button" aria-label="Fechar imagem ampliada">×</button><img alt=""><p></p>';
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("p");
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightboxImage.removeAttribute("src");
  };

  lightbox.querySelector("button").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });

  document.querySelectorAll(".gallery-button").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      const figure = button.closest("figure");
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = figure.querySelector("figcaption").textContent.trim().replace(/\s+/g, " ");
      lightbox.classList.add("open");
    });
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }
});