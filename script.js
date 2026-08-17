/*
      ===========================================================
      LINKS EXTERNOS OPCIONAIS
      -----------------------------------------------------------
      Regra do projeto:
      - O estudante não precisa sair da página para aprender
        o conteúdo principal.
      - Links externos ficam apenas em "Para aprofundar".
      - target="_blank" abre em nova guia.
      ===========================================================
    */
    const linksExternos = {
      aula31Presente: "https://www.correiobraziliense.com.br/mundo/2024/11/6999034-naufragio-de-barco-de-migrantes-na-grecia-deixa-quatro-mortos.html",
      aula32Pericles: "https://historia.nationalgeographic.com.es/a/pericles-el-triunfo-de-la-democracia_18974",
      aula33Esparta: "https://mundoeducacao.uol.com.br/historiageral/esparta.htm",
      aula34Video: "https://youtu.be/UJDqNuIpjFU?si=R3MDSHK0kDmb24RC"
    };

    const externalBox = (texto, url, rotulo="Abrir conteúdo externo") => `
      <div class="external-box">
        <h4>↗ Para aprofundar</h4>
        <p>${texto}</p>
        <a class="external-link" href="${url}" target="_blank" rel="noopener noreferrer">${rotulo} ↗</a>
      </div>
    `;

    const quiz = (question, options, correctIndex, explanation) => {
      const id = "q" + Math.random().toString(36).slice(2,8);
      return `
        <div class="quiz" id="${id}" data-answer="${correctIndex}">
          <h4>${question}</h4>
          <div class="options">
            ${options.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")}
          </div>
          <div class="feedback"></div>
          <template class="explanation">${explanation}</template>
        </div>`;
    };

    const content = {
      "31-regioes":{
        eyebrow:"Aula 31 • Atlas histórico",
        title:"Mapa e regiões da Grécia Antiga",
        body:`
          <p class="intro-box">A Grécia Antiga não correspondia apenas ao território da Grécia atual. O material da aula organiza o mundo grego em quatro grandes regiões.</p>
          <div class="cards-4">
            <div class="fact"><b>Grécia Continental</b>Ao sul da Península Balcânica.</div>
            <div class="fact"><b>Grécia Insular</b>Ilhas dos mares Egeu e Jônico.</div>
            <div class="fact"><b>Grécia Asiática</b>Faixa de terra situada na Ásia Menor.</div>
            <div class="fact"><b>Magna Grécia</b>Área de expansão na Península Itálica.</div>
          </div>
          <h3>Uma primeira pista</h3>
          <p>A primeira civilização grega apresentada na aula desenvolveu-se na ilha de Creta, no Mar Egeu. O relevo montanhoso favoreceu a formação de diferentes comunidades e cidades independentes.</p>
          ${quiz(
            "Em qual região surgiu a primeira civilização grega destacada na aula?",
            ["Na ilha de Creta, no Mar Egeu.","Na Magna Grécia.","No norte da África.","Na Península Itálica."],
            0,
            "A aula identifica Creta, no Mar Egeu, como o espaço da civilização cretense ou minoica."
          )}
        `
      },

      "31-tempo":{
        eyebrow:"Aula 31 • Cronologia",
        title:"Uma viagem pelos períodos da Grécia",
        body:`
          <p class="intro-box">Para compreender a formação e o desenvolvimento do mundo grego, a aula apresenta uma divisão historiográfica em diferentes períodos.</p>
          <div class="timeline">
            <div class="time-item"><b>Pré-Homérico</b><small>Fixação das primeiras populações; destaque para cretenses e micênicos.</small></div>
            <div class="time-item"><b>Homérico</b><small>Sociedade organizada em genos e presença das tradições atribuídas a Homero.</small></div>
            <div class="time-item"><b>Arcaico</b><small>Fortalecimento das pólis e expansão grega.</small></div>
            <div class="time-item"><b>Clássico</b><small>Período de grande importância política e cultural das cidades gregas.</small></div>
            <div class="time-item"><b>Helenístico</b><small>Último período apresentado na divisão historiográfica da aula.</small></div>
          </div>
          <h3>Do oikos à pólis</h3>
          <p>A aula explica que a sociedade grega foi formada pela presença de povos como aqueus, jônios, eólios e dórios. A base social passou pelo <b>oikos</b>, uma grande unidade familiar com dependentes e bens. Com as transformações políticas, formaram-se cidades independentes chamadas <b>pólis</b>.</p>
        `
      },

      "31-homero":{
        eyebrow:"Aula 31 • Fontes e literatura",
        title:"Homero, Ilíada e Odisseia",
        body:`
          <p class="intro-box">No Período Homérico, as principais fontes escritas destacadas pela aula são dois longos poemas atribuídos a Homero.</p>
          <div class="cards-2">
            <div class="fact"><b>Ilíada</b>Narra a Guerra de Troia, que teria ocorrido no século XII a.C.</div>
            <div class="fact"><b>Odisseia</b>Narra as aventuras do retorno do herói Ulisses.</div>
          </div>
          <h3>Como se organizava a sociedade?</h3>
          <p>Segundo o material, nesse período a sociedade era organizada em <b>genos</b>, conjuntos de grupos familiares governados por patriarcas.</p>
          ${quiz(
            "Quais obras são apresentadas como importantes fontes escritas do Período Homérico?",
            ["Ilíada e Odisseia.","República e Política.","Teogonia e República.","Ética e Odisseia."],
            0,
            "A aula apresenta Ilíada e Odisseia como as principais fontes escritas sobre o Período Homérico."
          )}
        `
      },

      "31-expansao":{
        eyebrow:"Aula 31 • Expansão",
        title:"Por que os gregos partiram?",
        body:`
          <p class="intro-box">A expansão grega não teve uma única causa. A aula apresenta diferentes fatores sociais, econômicos e territoriais.</p>
          <div class="cards-4">
            <div class="fact"><b>Terras</b>Muitas terras estavam concentradas nas mãos de poucos.</div>
            <div class="fact"><b>Dívidas</b>Pequenos proprietários podiam ser escravizados por dívidas.</div>
            <div class="fact"><b>Ferro</b>Havia interesse em obter ferro.</div>
            <div class="fact"><b>Agricultura</b>Buscavam-se novas terras agricultáveis.</div>
          </div>
          <p>Com a expansão, os gregos ocuparam regiões às margens do Mar Mediterrâneo, do Mar Negro, da Ásia Menor e do norte da África.</p>
          ${quiz(
            "Segundo a atividade da aula, qual alternativa explica principalmente a expansão grega?",
            ["Falta de interesse em permanecer na mesma região.","Falta de terras férteis e aumento da população.","Falta de espaço para o comércio.","Falta de organização dos oikos."],
            1,
            "A resposta apresentada na aula é a falta de terras férteis associada ao aumento da população."
          )}
          ${externalBox(
            "A aula inicia aproximando a discussão histórica do tema contemporâneo das migrações. Este link pode aparecer somente como leitura opcional, após a explicação principal.",
            linksExternos.aula31Presente,
            "Ler notícia usada como referência"
          )}
        `
      },

      "32-origens":{
        eyebrow:"Aula 32 • Jornal político",
        title:"Como nasceu a democracia ateniense?",
        body:`
          <p class="intro-box">Atenas nem sempre foi uma democracia. A aula mostra um processo marcado por disputas políticas e reivindicações de diferentes grupos.</p>
          <div class="cards-3">
            <div class="fact"><b>Antes</b>O poder político e econômico estava concentrado na aristocracia dos eupátridas.</div>
            <div class="fact"><b>Sólon • 594 a.C.</b>Suprimiu a escravidão por dívidas entre cidadãos atenienses e reorganizou categorias sociais.</div>
            <div class="fact"><b>Clístenes • 508 a.C.</b>Promoveu reformas que ampliaram a participação dos cidadãos e são associadas ao nascimento da democracia ateniense.</div>
          </div>
          <h3>Verbete do almanaque</h3>
          <div class="fact"><b>Democracia</b>Na explicação da aula, a palavra reúne <i>demos</i> (povo) + <i>kratos</i> (poder): “poder do povo”.</div>
        `
      },

      "32-cidadania":{
        eyebrow:"Aula 32 • Cidadania",
        title:"Todos participavam da democracia?",
        body:`
          <p class="intro-box">Não. A própria aula chama atenção para a diferença entre a democracia ateniense e a democracia atual.</p>
          <div class="cards-3">
            <div class="fact"><b>Mulheres</b>Não eram consideradas cidadãs para participação política.</div>
            <div class="fact"><b>Estrangeiros</b>Não participavam dos principais órgãos da democracia ateniense.</div>
            <div class="fact"><b>Escravizados</b>Também estavam excluídos da cidadania política.</div>
          </div>
          <h3>Quem participava?</h3>
          <p>Na Eclésia participavam os cidadãos de Atenas, definidos na aula como homens livres com mais de 18 anos e filhos de pais atenienses.</p>
          ${quiz(
            "A democracia ateniense incluía politicamente toda a população?",
            ["Sim, todas as pessoas podiam participar.","Não, a participação era restrita a uma parcela da população."],
            1,
            "A aula destaca que mulheres, estrangeiros e escravizados não eram cidadãos com participação política."
          )}
        `
      },

      "32-governo":{
        eyebrow:"Aula 32 • Infográfico",
        title:"Como funcionava a democracia ateniense?",
        body:`
          <p class="intro-box">A organização política apresentada na aula envolvia diferentes órgãos e funções.</p>
          <div class="cards-3">
            <div class="fact"><b>Eclésia</b>Assembleia do Povo: votava leis, escolhia magistrados e decidia gastos públicos.</div>
            <div class="fact"><b>Boulé</b>Conselho dos Quinhentos: preparava projetos para votação na Assembleia.</div>
            <div class="fact"><b>Estrategos</b>Dez cidadãos eleitos por ano; a aula os apresenta como responsáveis pela aprovação dos projetos do Conselho.</div>
          </div>
          <h3>O século de Péricles</h3>
          <p>A partir de 450 a.C., sob a liderança de Péricles, a aula destaca a criação de um Tribunal Popular com 6 mil cidadãos e uma remuneração que permitia a participação política de cidadãos mais pobres na Eclésia.</p>
          ${externalBox(
            "Para estudantes que quiserem ampliar o estudo sobre Péricles, o link pode aparecer ao final da seção, nunca como requisito para compreender o conteúdo.",
            linksExternos.aula32Pericles,
            "Conhecer mais sobre Péricles"
          )}
        `
      },

      "32-comparar":{
        eyebrow:"Aula 32 • Comparação",
        title:"Democracia ateniense × democracia brasileira",
        body:`
          <p class="intro-box">A aula propõe comparar momentos históricos distintos e identificar mudanças e permanências.</p>
          <div class="cards-2">
            <div class="fact"><b>Atenas Antiga</b>Democracia direta e participação restrita a uma parcela da população.</div>
            <div class="fact"><b>Brasil atual</b>O material apresenta a democracia brasileira como representativa, na qual o povo elege representantes.</div>
          </div>
          <h3>O que permanece?</h3>
          <p>A retomada da atividade destaca uma ideia central: o povo deve participar das decisões da sociedade, embora a forma e o alcance dessa participação tenham mudado.</p>
          <div class="quiz">
            <h4>Pense e registre</h4>
            <p>Qual mudança entre Atenas e o Brasil atual você considera mais importante? Explique oralmente ou registre no caderno.</p>
          </div>
        `
      },

      "33-perfil":{
        eyebrow:"Aula 33 • Dossiê",
        title:"Perfil da pólis de Esparta",
        body:`
          <p class="intro-box">A aula apresenta Esparta como uma cidade-Estado conhecida por sua formação guerreira e por características distintas de Atenas.</p>
          <div class="cards-3">
            <div class="fact"><b>Localização</b>Península do Peloponeso, na região da Lacônia, entre altas montanhas.</div>
            <div class="fact"><b>Mar</b>A aula destaca que Esparta não tinha saída para o mar.</div>
            <div class="fact"><b>Origens guerreiras</b>A cidade, fundada pelos dórios, expandiu-se ao conquistar e submeter os messênios em busca de terras férteis.</div>
          </div>
          <h3>Um modo de vida marcado pela guerra</h3>
          <p>O material enfatiza disciplina, força e obediência como valores fundamentais da formação espartana.</p>
          ${externalBox(
            "Uma leitura externa sobre Esparta pode ficar disponível como complemento, especialmente para revisão ou curiosidade.",
            linksExternos.aula33Esparta,
            "Ler conteúdo complementar"
          )}
        `
      },

      "33-educacao":{
        eyebrow:"Aula 33 • Formação",
        title:"A educação militarista",
        body:`
          <p class="intro-box">A formação do jovem espartano é um dos eixos centrais da aula.</p>
          <div class="timeline">
            <div class="time-item"><b>Infância</b><small>A criança era avaliada segundo valores guerreiros.</small></div>
            <div class="time-item"><b>Até 7 anos</b><small>Permanecia com a mãe e aprendia noções básicas.</small></div>
            <div class="time-item"><b>Formação</b><small>A educação era orientada pela disciplina e preparação militar.</small></div>
            <div class="time-item"><b>17 anos</b><small>Após rito de passagem, tornava-se guerreiro, segundo a aula.</small></div>
            <div class="time-item"><b>30 anos</b><small>Depois do período dedicado à guerra, tornava-se cidadão.</small></div>
          </div>
          <h3>E as meninas?</h3>
          <p>A aula apresenta que as meninas eram preparadas para o mundo doméstico e também deveriam estar fisicamente preparadas para terem filhos considerados sadios e futuros guerreiros, dentro dos valores daquela sociedade.</p>
        `
      },

      "33-politica":{
        eyebrow:"Aula 33 • Organização política",
        title:"Quem governava Esparta?",
        body:`
          <p class="intro-box">O governo de Esparta é definido na aula como uma <b>oligarquia</b>, isto é, governo exercido por uma minoria.</p>
          <div class="cards-3">
            <div class="fact"><b>Gerúsia</b>Conselho de 30 anciãos, incluindo dois reis. Propunha leis, tratava de guerras e julgava causas.</div>
            <div class="fact"><b>Ápela</b>Assembleia de cidadãos acima de 30 anos. Votava propostas apresentadas pela Gerúsia.</div>
            <div class="fact"><b>Eforato</b>Cinco éforos eleitos por um ano. Convocavam tropas, podiam convocar a Ápela e aplicavam decisões da Gerúsia.</div>
          </div>
          ${quiz(
            "Qual órgão era formado por um conselho de anciãos que propunha leis?",
            ["Ápela","Eforato","Gerúsia"],
            2,
            "A Gerúsia era o conselho de anciãos apresentado pela aula como responsável por propor leis."
          )}
        `
      },

      "33-desafio":{
        eyebrow:"Aula 33 • Atividade",
        title:"Desafio espartano",
        body:`
          <p class="intro-box">O almanaque transforma duas atividades da aula em um momento de produção e verificação.</p>
          <div class="fact">
            <b>Desafio 1 • Construa uma frase</b>
            Use todas as palavras: <strong>guerreiros • escola • disciplina • batalha</strong>.
          </div>
          <div class="quiz">
            <h4>Desafio 2 • Relacione</h4>
            <p>Qual órgão era uma assembleia formada por cidadãos e votava propostas da Gerúsia?</p>
            <div class="options">
              <button class="opt" data-manual="wrong">Gerúsia</button>
              <button class="opt" data-manual="correct">Ápela</button>
              <button class="opt" data-manual="wrong">Eforato</button>
            </div>
            <div class="feedback"></div>
          </div>
        `
      },

      "34-religiao":{
        eyebrow:"Aula 34 • Religião",
        title:"Religião e mitologia grega",
        body:`
          <p class="intro-box">Os gregos acreditavam em vários deuses e, por isso, a aula caracteriza sua religião como politeísta.</p>
          <div class="cards-3">
            <div class="fact"><b>Politeísmo</b>Crença em vários deuses.</div>
            <div class="fact"><b>Monte Olimpo</b>Para os gregos, os deuses viviam no alto do Monte Olimpo.</div>
            <div class="fact"><b>Explicar o mundo</b>A religião ajudava a explicar a origem da vida, a vida após a morte e fenômenos da natureza.</div>
          </div>
          <h3>Deuses com características humanas</h3>
          <p>Segundo a aula, os deuses eram considerados imortais, mas reagiam como seres humanos: guerreavam, amavam, sentiam ódio, ciúme e inveja, casavam-se e tinham filhos.</p>
          ${quiz(
            "Qual característica pertence à religião da Grécia Antiga?",
            ["Os deuses eram mortais.","Os gregos eram politeístas.","Os deuses viviam nas cidades entre os gregos.","Os deuses não possuíam sentimentos humanos."],
            1,
            "A atividade da aula identifica o politeísmo como a alternativa correta."
          )}
        `
      },

      "34-deuses":{
        eyebrow:"Aula 34 • Galeria mitológica",
        title:"Quem é quem no Olimpo?",
        body:`
          <p class="intro-box">A aula lista diferentes divindades e suas atribuições. O formato de cards facilita a consulta rápida, típica de um almanaque.</p>
          <div class="cards-3">
            <div class="fact"><b>⚡ Zeus</b>Era o mais poderoso.</div>
            <div class="fact"><b>🏹 Ártemis</b>Deusa da caça.</div>
            <div class="fact"><b>❤️ Afrodite</b>Deusa do amor e da beleza.</div>
            <div class="fact"><b>🔱 Poseidon</b>Deus dos mares.</div>
            <div class="fact"><b>🌾 Deméter</b>Deusa da fertilidade.</div>
            <div class="fact"><b>🎵 Apolo</b>Deus da música.</div>
            <div class="fact"><b>🔥 Hefesto</b>Deus do fogo e da metalurgia.</div>
            <div class="fact"><b>✉️ Hermes</b>Deus mensageiro.</div>
            <div class="fact"><b>🏠 Héstia</b>Deusa dos lares.</div>
          </div>
          ${externalBox(
            "A aula utiliza um trailer cinematográfico para iniciar a conversa sobre deuses e heróis. Esse é um bom exemplo de conteúdo que vale manter como link externo, pois o vídeo é hospedado no YouTube.",
            linksExternos.aula34Video,
            "Assistir ao vídeo citado na aula"
          )}
        `
      },

      "34-filosofia":{
        eyebrow:"Aula 34 • Filosofia",
        title:"Do mito à razão",
        body:`
          <p class="intro-box">A aula faz uma transição clara: primeiro os gregos explicavam aspectos do mundo por meio da religião; depois, alguns pensadores passaram a buscar explicações baseadas na razão.</p>
          <div class="cards-2">
            <div class="fact"><b>Explicação religiosa</b>Deuses e deusas influenciavam a natureza e a vida das pessoas.</div>
            <div class="fact"><b>Investigação racional</b>Alguns gregos passaram a fazer perguntas diferentes e procurar explicações por meio da razão.</div>
          </div>
          <h3>Uma nova atitude diante do mundo</h3>
          <p>No material, o surgimento da Filosofia está ligado à vontade de compreender o mundo, o comportamento humano, a razão e a natureza.</p>
        `
      },

      "34-filosofos":{
        eyebrow:"Aula 34 • Biografias",
        title:"Galeria dos filósofos",
        body:`
          <div class="cards-3">
            <div class="fact"><b>Sócrates</b>Preocupava-se com questões humanas, como honra e moral. A aula destaca a ideia de reconhecer os limites do próprio saber.</div>
            <div class="fact"><b>Platão</b>Discípulo de Sócrates. O material associa seu pensamento ao mundo das ideias e à ideia do “bem”.</div>
            <div class="fact"><b>Aristóteles</b>Discípulo de Platão. Defendia teorias apoiadas em fatos demonstráveis e fundou o Liceu.</div>
          </div>
          <div class="quiz">
            <h4>Pense como um filósofo</h4>
            <p>Se você fosse um filósofo hoje, que pergunta faria para fazer as pessoas pensarem mais sobre suas atitudes?</p>
            <textarea aria-label="Escreva sua pergunta" placeholder="Escreva aqui sua pergunta..." style="width:100%;min-height:120px;padding:12px;border:1px solid #81796d;background:#fffdf8;font:inherit;resize:vertical"></textarea>
          </div>
        `
      },

      "dicionario":{
        eyebrow:"Consulta rápida",
        title:"Dicionário do Almanaque",
        body:`
          <p class="intro-box">Conceitos essenciais apresentados nas quatro aulas.</p>
          <div class="dictionary-grid">
            <div class="dict"><b>Oikos</b><br>Unidade familiar que incluía parentes, dependentes e bens.</div>
            <div class="dict"><b>Pólis</b><br>Cidade-Estado grega.</div>
            <div class="dict"><b>Genos</b><br>Grupo familiar apresentado na organização do Período Homérico.</div>
            <div class="dict"><b>Democracia</b><br>Na explicação da aula: <i>demos</i> + <i>kratos</i>, “poder do povo”.</div>
            <div class="dict"><b>Eclésia</b><br>Assembleia do Povo em Atenas.</div>
            <div class="dict"><b>Boulé</b><br>Conselho dos Quinhentos.</div>
            <div class="dict"><b>Oligarquia</b><br>Governo exercido por uma minoria; conceito usado na aula sobre Esparta.</div>
            <div class="dict"><b>Politeísmo</b><br>Crença em vários deuses.</div>
            <div class="dict"><b>Mitologia</b><br>Conjunto de narrativas relacionadas aos deuses e heróis.</div>
            <div class="dict"><b>Filosofia</b><br>Na aula, relaciona-se à busca de explicações por meio da razão.</div>
          </div>
        `
      }
    };

    const curiosityItems = [
      "A aula 31 apresenta Creta como o local onde se desenvolveu a primeira civilização grega estudada.",
      "A palavra democracia é explicada na aula 32 pela união de demos (povo) e kratos (poder).",
      "Na democracia ateniense estudada na aula 32, mulheres, estrangeiros e escravizados não participavam politicamente como cidadãos.",
      "A aula 33 define o governo de Esparta como uma oligarquia, isto é, governo de poucos.",
      "A Gerúsia, a Ápela e o Eforato aparecem na aula 33 como órgãos da organização política espartana.",
      "A aula 34 caracteriza a religião grega como politeísta.",
      "Segundo a aula 34, Zeus era apresentado como o mais poderoso entre os deuses listados.",
      "A aula 34 apresenta Sócrates, Platão e Aristóteles entre os principais filósofos gregos."
    ];

    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modalTitle");
    const modalEyebrow = document.getElementById("modalEyebrow");
    const modalBody = document.getElementById("modalBody");

    function openModal(key){
      const item = content[key];
      if(!item) return;
      modalEyebrow.textContent = item.eyebrow;
      modalTitle.textContent = item.title;
      modalBody.innerHTML = item.body;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";
      wireQuizzes();
      setTimeout(()=>document.getElementById("closeModal").focus(),50);
    }

    function closeModal(){
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden","true");
      document.body.style.overflow = "";
    }

    function wireQuizzes(){
      document.querySelectorAll(".quiz[data-answer]").forEach(q=>{
        const answer = Number(q.dataset.answer);
        const feedback = q.querySelector(".feedback");
        const explanation = q.querySelector(".explanation")?.innerHTML || "";
        q.querySelectorAll(".opt[data-i]").forEach(btn=>{
          btn.addEventListener("click",()=>{
            q.querySelectorAll(".opt").forEach(o=>o.classList.remove("correct","wrong"));
            if(Number(btn.dataset.i)===answer){
              btn.classList.add("correct");
              feedback.textContent = "Resposta correta! " + explanation;
            }else{
              btn.classList.add("wrong");
              feedback.textContent = "Ainda não. Observe novamente as informações desta seção e tente outra alternativa.";
            }
          });
        });
      });

      document.querySelectorAll(".opt[data-manual]").forEach(btn=>{
        btn.addEventListener("click",()=>{
          const quizEl = btn.closest(".quiz");
          quizEl.querySelectorAll(".opt").forEach(o=>o.classList.remove("correct","wrong"));
          const feedback = quizEl.querySelector(".feedback");
          if(btn.dataset.manual==="correct"){
            btn.classList.add("correct");
            feedback.textContent="Resposta correta! A Ápela era a assembleia formada por cidadãos que votava propostas da Gerúsia.";
          }else{
            btn.classList.add("wrong");
            feedback.textContent="Ainda não. Tente novamente.";
          }
        });
      });
    }

    document.querySelectorAll("[data-open]").forEach(el=>{
      el.addEventListener("click",()=>openModal(el.dataset.open));
    });

    document.getElementById("closeModal").addEventListener("click",closeModal);
    modal.addEventListener("click",e=>{ if(e.target===modal) closeModal(); });
    document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });

    document.getElementById("newCuriosity").addEventListener("click",()=>{
      const item = curiosityItems[Math.floor(Math.random()*curiosityItems.length)];
      document.getElementById("curiosity").textContent = item;
    });
