function openDay(dayKey, shouldScroll) {
      document.querySelectorAll(".day-panel").forEach(p => p.classList.remove("active"));
      document.querySelectorAll(".day-tab").forEach(t => t.classList.remove("active"));

      const panel = document.getElementById("panel-" + dayKey);
      const tab = document.querySelector(`.day-tab[data-day="${dayKey}"]`);
      if (panel) panel.classList.add("active");
      if (tab) tab.classList.add("active");

      if (dayKey === "vendredi") renderFridayReview();
      if (shouldScroll) {
        document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
      }
    }

    let timerSeconds = 20 * 60;
    let timerInterval = null;

    function updateTimerDisplay() {
      const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
      const s = String(timerSeconds % 60).padStart(2, "0");
      document.getElementById("timer-display").textContent = `${m}:${s}`;
    }

    function toggleTimer() {
      const btn = document.getElementById("timer-toggle");
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = "Start";
      } else {
        btn.textContent = "Pause";
        timerInterval = setInterval(() => {
          if (timerSeconds > 0) {
            timerSeconds--;
            updateTimerDisplay();
          } else {
            clearInterval(timerInterval);
            timerInterval = null;
            btn.textContent = "Fini !";
          }
        }, 1000);
      }
    }

    function resetTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      timerSeconds = 20 * 60;
      document.getElementById("timer-toggle").textContent = "Start";
      updateTimerDisplay();
    }

    const quizzes = {
      lundi: [
        { q: "1. Every Monday, our team ___ a 15-minute stand-up meeting.", options: ["has", "is having", "having"], answer: 0, exp: "« Every Monday » = habitude régulière → Present Simple (has)." },
        { q: "2. Please don't disturb Paul, he ___ a client right now.", options: ["calls", "is calling", "called"], answer: 1, exp: "« Right now » = action en cours → Present Continuous (is calling)." },
        { q: "3. Normally I ___ from the office, but this week I'm working from home.", options: ["work", "am working", "worked"], answer: 0, exp: "« Normally » indique la routine habituelle → Present Simple (work)." },
        { q: "4. When I joined the call, they ___ the first topic.", options: ["already discussed", "have already discussed", "had already discussed"], answer: 2, exp: "Action terminée AVANT un autre moment passé → Past Perfect (had already discussed)." },
        { q: "5. By 5:00 PM yesterday, she ___ all the invoices.", options: ["had sent", "has sent", "sends"], answer: 0, exp: "« By 5:00 PM yesterday » situe un bilan avant une heure passée → Past Perfect (had sent)." }
      ],
      mardi: [
        { q: "1. We are ___ looking for a new project manager. (actuellement)", options: ["actually", "currently", "eventually"], answer: 1, exp: "« Currently » = actuellement. « Actually » signifie « en fait »." },
        { q: "2. Could you ___ me a favor and check this slide?", options: ["make", "do", "give"], answer: 1, exp: "Collocation figée : « do someone a favor »." },
        { q: "3. Management needs to ___ a final decision before Friday.", options: ["do", "make", "take"], answer: 1, exp: "On dit « make a decision », « make a mistake », « make progress »." },
        { q: "4. « Please submit your report no later than Thursday. » Que dois-tu faire ?", options: ["Envoyer après jeudi", "Envoyer jeudi ou avant", "Envoyer uniquement vendredi"], answer: 1, exp: "« No later than » = au plus tard le (on or before Thursday)." },
        { q: "5. I thought the meeting was at 2 PM, but ___ it's at 3 PM. (en fait)", options: ["currently", "actually", "eventually"], answer: 1, exp: "Pour corriger une information (« en fait »), on utilise « actually »." }
      ],
      mercredi: [
        { q: "1. I look forward to ___ from you soon.", options: ["hear", "hearing", "heard"], answer: 1, exp: "Après « look forward to », le verbe prend toujours -ing (hearing)." },
        { q: "2. Our manager suggested ___ the deadline by two days.", options: ["to extend", "extending", "extend"], answer: 1, exp: "« Suggest » est suivi directement de V-ing (suggest extending)." },
        { q: "3. ___ the tight budget, we completed the project on time.", options: ["Despite of", "Despite", "Although of"], answer: 1, exp: "« Despite » n'est jamais suivi de « of » (contrairement à « in spite of »)." },
        { q: "4. Thank you for ___ me the updated presentation.", options: ["send", "to send", "sending"], answer: 2, exp: "Après une préposition (for, before, after, without), le verbe est toujours en -ing." },
        { q: "5. ___ very busy this week, she still joined the call.", options: ["Despite being", "Despite of being", "Despite she was"], answer: 0, exp: "« Despite + V-ing » (Despite being) est la seule structure correcte ici." }
      ],
      jeudi: [
        { q: "1. We had to ___ the client meeting until next Tuesday. (reporter)", options: ["put on", "put off", "put up"], answer: 1, exp: "« Put off » = reporter / remettre à plus tard (= postpone)." },
        { q: "2. I will ___ with the supplier tomorrow morning. (faire un suivi / relancer)", options: ["follow up", "give up", "turn up"], answer: 0, exp: "« Follow up » = faire un suivi, relancer." },
        { q: "3. She wants to ___ an important issue during the meeting. (aborder)", options: ["bring up", "take off", "put out"], answer: 0, exp: "« Bring up a topic/issue » = aborder ou soulever un sujet." },
        { q: "4. Because of the strike, they decided to ___ the event completely. (annuler)", options: ["call off", "put off", "carry out"], answer: 0, exp: "« Call off » = annuler (= cancel), alors que « put off » = reporter." },
        { q: "5. Our team will ___ a customer survey next month. (mener / réaliser)", options: ["carry out", "call off", "bring up"], answer: 0, exp: "« Carry out a survey / a test / a task » = mener, réaliser." }
      ],
      vendredi: [
        { q: "1. Sarah : « Hi! What are you working on this week? » — Ta réponse :", options: ["Actually, I work on the Q4 budget.", "I am currently working on the Q4 budget.", "I currently working on the Q4 budget."], answer: 1, exp: "« Currently » (actuellement) + Present Continuous (« am working »)." },
        { q: "2. Sarah : « Can we still meet tomorrow afternoon? » — Tu dois reporter à jeudi :", options: ["Could we put off the meeting? I suggest moving it to Thursday.", "Could we put on the meeting? I suggest to move it to Thursday.", "Could we call off the meeting? I suggest move it on Thursday."], answer: 0, exp: "Combo parfait : « put off » (reporter) + « suggest moving » (suggest + V-ing)." },
        { q: "3. Sarah : « When do you need my feedback? » — Tu le veux au plus tard mercredi 17h :", options: ["Please send it after Wednesday at 5 PM.", "Please send it no later than Wednesday at 5 PM.", "Please send it no later than on Wednesday in 5 PM."], answer: 1, exp: "« No later than Wednesday at 5 PM » = au plus tard mercredi à 17h." },
        { q: "4. Sarah : « Great, thanks! Talk soon. » — Pour conclure poliment :", options: ["Thank you for help me. I look forward to see you Thursday.", "Despite of the delay, thanks. Looking forward to see you.", "Thanks for helping me with this. I look forward to seeing you on Thursday!"], answer: 2, exp: "« Thanks for + V-ing », « look forward to + V-ing », et « on + jour »." }
      ]
    };

    const quizScores = {};

    function renderQuiz(dayKey) {
      const container = document.getElementById("quiz-" + dayKey);
      container.innerHTML = "";
      quizScores[dayKey] = 0;
      updateQuizScore(dayKey);

      quizzes[dayKey].forEach((item, qIdx) => {
        const div = document.createElement("div");
        div.className = "exo-item";
        div.innerHTML = `
          <div class="exo-prompt">${item.q}</div>
          <div class="exo-choices" id="q-${dayKey}-${qIdx}">
            ${item.options.map((opt, oIdx) => `
              <button type="button" class="choice-btn" onclick="checkQuiz('${dayKey}', ${qIdx}, ${oIdx}, this)">${opt}</button>
            `).join("")}
          </div>
          <div class="exo-feedback" id="fb-${dayKey}-${qIdx}"></div>
        `;
        container.appendChild(div);
      });
    }

    function checkQuiz(dayKey, qIdx, oIdx, btn) {
      const item = quizzes[dayKey][qIdx];
      const buttons = document.querySelectorAll(`#q-${dayKey}-${qIdx} button`);
      const fb = document.getElementById(`fb-${dayKey}-${qIdx}`);

      buttons.forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.answer) b.classList.add("correct");
      });

      if (oIdx === item.answer) {
        quizScores[dayKey]++;
        fb.className = "exo-feedback ok";
        fb.innerHTML = `✅ <strong>Bravo !</strong> ${item.exp}`;
      } else {
        btn.classList.add("wrong");
        fb.className = "exo-feedback ko";
        fb.innerHTML = `❌ <strong>À retenir :</strong> ${item.exp}`;
      }
      updateQuizScore(dayKey);
    }

    function updateQuizScore(dayKey) {
      const total = quizzes[dayKey].length;
      document.getElementById("score-" + dayKey).textContent = `Score : ${quizScores[dayKey]} / ${total}`;
    }

    const globalBank = [
      { id: 1, cat: "Grammaire", lvl: "A2", q: "Our office ___ at 8:30 AM every weekday.", options: ["opens", "is opening", "open", "opening"], correct: "opens", exp: "Habitude régulière (every weekday) → Present Simple (opens)." },
      { id: 2, cat: "Grammaire", lvl: "A2", q: "Sorry, I can't talk right now, I ___ a presentation.", options: ["am preparing", "prepare", "prepared", "preparing"], correct: "am preparing", exp: "Action en cours au moment où l'on parle (right now) → Present Continuous." },
      { id: 3, cat: "Grammaire", lvl: "B1", q: "She ___ in Lyon since 2021.", options: ["has lived", "lives", "is living", "lived"], correct: "has lived", exp: "Action commencée dans le passé et toujours vraie avec « since » → Present Perfect." },
      { id: 4, cat: "Grammaire", lvl: "B1", q: "We ___ the contract last Friday.", options: ["signed", "have signed", "had sign", "were sign"], correct: "signed", exp: "Date passée précise et terminée (last Friday) → Past Simple (signed)." },
      { id: 5, cat: "Grammaire", lvl: "B2", q: "When I opened my inbox, the client ___ already ___ the invoice.", options: ["had / paid", "has / paid", "was / paying", "did / pay"], correct: "had / paid", exp: "Action antérieure à un moment passé (When I opened) → Past Perfect (had paid)." },
      { id: 6, cat: "Grammaire", lvl: "B1", q: "If we ___ more time, we would redesign the whole website.", options: ["had", "have", "would have", "will have"], correct: "had", exp: "2e conditionnel (hypothèse) : If + Past Simple (had), ... would + infinitif." },
      { id: 7, cat: "Grammaire", lvl: "B1", q: "While I ___ the report, my laptop suddenly crashed.", options: ["was writing", "wrote", "have written", "write"], correct: "was writing", exp: "Action longue en cours dans le passé interrompue par une autre → Past Continuous." },
      { id: 8, cat: "Grammaire", lvl: "B2", q: "By the time the meeting started, everyone ___ the slides.", options: ["had reviewed", "has reviewed", "reviewed", "was reviewing"], correct: "had reviewed", exp: "« By the time + Past Simple » appelle le Past Perfect (had reviewed)." },
      { id: 9, cat: "Grammaire", lvl: "A2", q: "How long ___ you worked for this company?", options: ["have", "do", "are", "did"], correct: "have", exp: "Durée jusqu'à aujourd'hui (« How long... ») → Present Perfect (have you worked)." },
      { id: 10, cat: "Grammaire", lvl: "B1", q: "Usually Marc ___ by car, but today he is taking the metro.", options: ["commutes", "is commuting", "commuted", "commute"], correct: "commutes", exp: "Routine habituelle (Usually) → Present Simple (commutes)." },
      { id: 11, cat: "Grammaire", lvl: "B1", q: "If she finishes early, she ___ us at the café.", options: ["will join", "would join", "joined", "joins to"], correct: "will join", exp: "1er conditionnel (futur probable) : If + Present Simple, ... will + infinitif." },
      { id: 12, cat: "Grammaire", lvl: "B2", q: "I haven't received your feedback ___.", options: ["yet", "already", "since", "still"], correct: "yet", exp: "En fin de phrase négative au Present Perfect, « pas encore » = yet." },

      { id: 13, cat: "Vocabulaire", lvl: "B1", q: "We are ___ negotiating with two new suppliers. (actuellement)", options: ["currently", "actually", "eventually", "sensibly"], correct: "currently", exp: "« Currently » = actuellement. « Actually » signifie « en fait »." },
      { id: 14, cat: "Vocabulaire", lvl: "B1", q: "I thought he was from Paris, but ___ he lives in Nantes. (en fait)", options: ["actually", "currently", "eventually", "presently"], correct: "actually", exp: "Pour corriger une idée (« en fait »), on utilise « actually »." },
      { id: 15, cat: "Vocabulaire", lvl: "A2", q: "Could you ___ me a favor and print these handouts?", options: ["do", "make", "give", "take"], correct: "do", exp: "Collocation figée : « do someone a favor »." },
      { id: 16, cat: "Vocabulaire", lvl: "A2", q: "We need to ___ a decision about the budget today.", options: ["make", "do", "take", "give"], correct: "make", exp: "En anglais : « make a decision » (et non do/take)." },
      { id: 17, cat: "Vocabulaire", lvl: "B1", q: "After three rounds of interviews, she ___ got the job. (finalement)", options: ["eventually", "actually", "currently", "possibly"], correct: "eventually", exp: "« Eventually » = finalement, au bout du compte (et non « éventuellement »)." },
      { id: 18, cat: "Vocabulaire", lvl: "B1", q: "Our team has ___ a lot of progress this quarter.", options: ["made", "done", "taken", "got"], correct: "made", exp: "Collocation : « make progress » (faire des progrès)." },
      { id: 19, cat: "Vocabulaire", lvl: "B1", q: "We ___ business with partners across Europe.", options: ["do", "make", "work", "create"], correct: "do", exp: "Collocation : « do business (with) »." },
      { id: 20, cat: "Vocabulaire", lvl: "B1", q: "I'm sorry, I ___ a mistake in the spreadsheet.", options: ["made", "did", "had", "put"], correct: "made", exp: "Collocation : « make a mistake »." },
      { id: 21, cat: "Vocabulaire", lvl: "B2", q: "Faux ami : « We need to ___ the conference next week. » (assister à)", options: ["attend", "assist", "wait", "support"], correct: "attend", exp: "« Attend » = assister à (un événement/réunion). « Assist » = aider." },
      { id: 22, cat: "Vocabulaire", lvl: "B2", q: "Please let me know if you need any ___ with the onboarding. (aide)", options: ["assistance", "attendance", "delay", "demand"], correct: "assistance", exp: "« Assistance » = aide. « Attendance » = présence." },
      { id: 23, cat: "Vocabulaire", lvl: "B1", q: "Let's ___ a quick call at 4 PM to align on the plan.", options: ["have", "do", "pass", "give"], correct: "have", exp: "On dit « have a call / have a meeting » (ou « make a phone call »)." },
      { id: 24, cat: "Vocabulaire", lvl: "B2", q: "Faux ami : « The new software is very ___. » (fiable)", options: ["reliable", "sensible", "comprehensive", "available"], correct: "reliable", exp: "« Reliable » = fiable. « Sensible » = raisonnable (pas sensible)." },

      { id: 25, cat: "Syntaxe", lvl: "B1", q: "I look forward to ___ from you soon.", options: ["hearing", "hear", "heard", "be hearing"], correct: "hearing", exp: "« Look forward to » est toujours suivi de V-ing (hearing)." },
      { id: 26, cat: "Syntaxe", lvl: "B2", q: "She suggested ___ the launch until November.", options: ["postponing", "to postpone", "postpone", "us to postpone"], correct: "postponing", exp: "« Suggest » est suivi de V-ing (suggest postponing), jamais de « to + V »." },
      { id: 27, cat: "Syntaxe", lvl: "B2", q: "___ the heavy traffic, he arrived on time for the pitch.", options: ["Despite", "Despite of", "Although of", "In spite"], correct: "Despite", exp: "On dit « Despite + nom » (sans « of ») ou « In spite of + nom »." },
      { id: 28, cat: "Syntaxe", lvl: "B1", q: "Thank you for ___ back to me so quickly.", options: ["getting", "get", "to get", "got"], correct: "getting", exp: "Après une préposition (« for »), un verbe prend toujours -ing." },
      { id: 29, cat: "Syntaxe", lvl: "A2", q: "The workshop is scheduled ___ Wednesday ___ 2:30 PM.", options: ["on / at", "in / at", "at / on", "on / in"], correct: "on / at", exp: "« On » pour les jours, « at » pour les heures." },
      { id: 30, cat: "Syntaxe", lvl: "B2", q: "___ being tired after the flight, she led the whole meeting.", options: ["Despite", "Although", "Despite of", "Even"], correct: "Despite", exp: "« Despite + V-ing » (Despite being). « Although » demande sujet + verbe (Although she was)." },
      { id: 31, cat: "Syntaxe", lvl: "B1", q: "Before ___ the email, double-check the attachment.", options: ["sending", "send", "to send", "sent"], correct: "sending", exp: "Préposition (Before / After / Without) + V-ing." },
      { id: 32, cat: "Syntaxe", lvl: "B1", q: "Please find ___ the updated invoice for September.", options: ["attached", "attaching", "attach", "to attach"], correct: "attached", exp: "Formule standard d'email : « Please find attached... » (Veuillez trouver ci-joint)." },
      { id: 33, cat: "Syntaxe", lvl: "B1", q: "I am writing ___ you about our upcoming renewal.", options: ["to inform", "for inform", "informing", "inform"], correct: "to inform", exp: "Pour exprimer un but (« pour vous informer »), on utilise « to + infinitif »." },
      { id: 34, cat: "Syntaxe", lvl: "B2", q: "Would you mind ___ me the link to the shared folder?", options: ["sending", "to send", "send", "sent"], correct: "sending", exp: "« Would you mind + V-ing » (Est-ce que cela vous dérangerait de...)." },
      { id: 35, cat: "Syntaxe", lvl: "A2", q: "We have a team lunch ___ Friday afternoon.", options: ["on", "in", "at", "to"], correct: "on", exp: "Dès qu'un jour est précisé (Friday afternoon), on utilise « on »." },
      { id: 36, cat: "Syntaxe", lvl: "B2", q: "He apologized for ___ late to the client call.", options: ["being", "be", "to be", "been"], correct: "being", exp: "« Apologize for + V-ing » (s'excuser d'être en retard)." },

      { id: 37, cat: "Phrasal", lvl: "B1", q: "We had to ___ the meeting because the CEO was sick. (reporter)", options: ["put off", "put on", "put out", "put up"], correct: "put off", exp: "« Put off » = reporter / remettre à plus tard." },
      { id: 38, cat: "Phrasal", lvl: "B1", q: "I'm writing to ___ on the proposal I sent last week. (faire un suivi)", options: ["follow up", "give up", "turn up", "set up"], correct: "follow up", exp: "« Follow up on » = faire un suivi / relancer à propos de." },
      { id: 39, cat: "Phrasal", lvl: "B1", q: "Let's ___ a 30-minute call for tomorrow morning. (organiser / planifier)", options: ["set up", "put off", "call off", "run out"], correct: "set up", exp: "« Set up a meeting/call » = organiser, mettre en place." },
      { id: 40, cat: "Phrasal", lvl: "B2", q: "They had to ___ the outdoor event because of the storm. (annuler)", options: ["call off", "put off", "bring up", "carry out"], correct: "call off", exp: "« Call off » = annuler complètement (contrairement à « put off » = reporter)." },
      { id: 41, cat: "Phrasal", lvl: "B1", q: "She decided to ___ the staffing issue during the review. (aborder)", options: ["bring up", "take off", "turn down", "look up"], correct: "bring up", exp: "« Bring up » = aborder / soulever un sujet." },
      { id: 42, cat: "Phrasal", lvl: "B2", q: "We need to ___ a full audit before Q3. (mener / réaliser)", options: ["carry out", "call off", "put off", "give up"], correct: "carry out", exp: "« Carry out » = mener, exécuter (une étude, un audit, un test)." },
      { id: 43, cat: "Phrasal", lvl: "B2", q: "« Please send your slides no later than Monday at noon. » Cela signifie :", options: ["Lundi à midi ou avant", "Après lundi midi", "Uniquement mardi matin", "Entre lundi midi et mardi"], correct: "Lundi à midi ou avant", exp: "« No later than » = au plus tard le (on or before)." },
      { id: 44, cat: "Phrasal", lvl: "B1", q: "« Could you finish this by Friday? » Que signifie « by Friday » ?", options: ["D'ici vendredi (au plus tard)", "Vendredi prochain uniquement", "Après vendredi", "Pendant tout le week-end"], correct: "D'ici vendredi (au plus tard)", exp: "« By + date » indique une échéance maximale (= au plus tard)." },
      { id: 45, cat: "Phrasal", lvl: "B2", q: "We are ___ time, so let's move to the last point. (manquer de)", options: ["running out of", "putting off", "carrying out", "looking forward to"], correct: "running out of", exp: "« Run out of time/budget » = manquer de temps / arriver à court de." },
      { id: 46, cat: "Phrasal", lvl: "B2", q: "Can you ___ the latest sales figures in the CRM? (chercher / vérifier)", options: ["look up", "look after", "put off", "call off"], correct: "look up", exp: "« Look up » = rechercher une information dans une base ou un document." },
      { id: 47, cat: "Phrasal", lvl: "B2", q: "We need to ___ a solution before the client calls back. (trouver / proposer)", options: ["come up with", "put up with", "run out of", "follow up"], correct: "come up with", exp: "« Come up with an idea / a solution » = trouver, proposer une idée." },
      { id: 48, cat: "Phrasal", lvl: "B1", q: "« The project is slightly behind schedule. » Cela veut dire que le projet est :", options: ["Légèrement en retard", "En avance sur le planning", "Annulé définitivement", "Terminé avant la date prévue"], correct: "Légèrement en retard", exp: "« Behind schedule » = en retard sur le calendrier." }
    ];

    let currentGlobalSet = [];
    let globalUserAnswers = {};
    let globalGraded = false;
    let lastGlobalIds = new Set();

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function generateGlobalQuiz(avoidPrevious = false) {
      const count = parseInt(document.getElementById("gq-count").value, 10);
      const filter = document.getElementById("gq-filter").value;

      let pool = filter === "all" ? [...globalBank] : globalBank.filter(q => q.cat === filter);

      if (avoidPrevious && lastGlobalIds.size > 0) {
        const fresh = pool.filter(q => !lastGlobalIds.has(q.id));
        const used = pool.filter(q => lastGlobalIds.has(q.id));
        pool = [...shuffleArray(fresh), ...shuffleArray(used)];
      } else {
        pool = shuffleArray(pool);
      }

      const finalCount = Math.min(count, pool.length);
      currentGlobalSet = pool.slice(0, finalCount).map(q => ({
        ...q,
        shuffledOptions: shuffleArray(q.options)
      }));

      lastGlobalIds = new Set(currentGlobalSet.map(q => q.id));
      globalUserAnswers = {};
      globalGraded = false;

      document.getElementById("gq-bank-info").textContent =
        filter === "all" ? `Banque : ${globalBank.length} questions` : `Banque (${filter}) : ${pool.length} questions`;

      document.getElementById("gq-summary").classList.remove("show");
      document.getElementById("gq-submit-btn").disabled = false;

      renderGlobalQuiz();
      updateGlobalProgress();
    }

    function renderGlobalQuiz() {
      const container = document.getElementById("gq-container");
      container.innerHTML = "";

      currentGlobalSet.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = "exo-item";
        div.innerHTML = `
          <div class="exo-head">
            <span class="exo-prompt">${idx + 1}. ${item.q}</span>
            <div style="display:flex; gap:6px;">
              <span class="tag tag-cat">${item.cat}</span>
              <span class="tag tag-lvl">${item.lvl}</span>
            </div>
          </div>
          <div class="exo-choices" id="gq-choices-${idx}">
            ${item.shuffledOptions.map((opt, oIdx) => `
              <button type="button" class="choice-btn" onclick="selectGlobalAnswer(${idx}, ${oIdx}, this)">${opt}</button>
            `).join("")}
          </div>
          <div class="exo-feedback" id="gq-fb-${idx}"></div>
        `;
        container.appendChild(div);
      });
    }

    function selectGlobalAnswer(qIdx, oIdx, btn) {
      if (globalGraded) return;
      globalUserAnswers[qIdx] = currentGlobalSet[qIdx].shuffledOptions[oIdx];

      const buttons = document.querySelectorAll(`#gq-choices-${qIdx} button`);
      buttons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      updateGlobalProgress();
    }

    function updateGlobalProgress() {
      const total = currentGlobalSet.length;
      const answered = Object.keys(globalUserAnswers).length;
      const pct = total ? Math.round((answered / total) * 100) : 0;
      document.getElementById("gq-progress-label").textContent = `${answered} / ${total} répondues`;
      document.getElementById("gq-progress-bar").style.width = pct + "%";
    }

    function gradeGlobalQuiz() {
      if (globalGraded) return;
      globalGraded = true;
      document.getElementById("gq-submit-btn").disabled = true;

      let score = 0;
      const catStats = {};

      currentGlobalSet.forEach((item, idx) => {
        if (!catStats[item.cat]) catStats[item.cat] = { ok: 0, total: 0 };
        catStats[item.cat].total++;

        const chosen = globalUserAnswers[idx];
        const isOk = chosen === item.correct;
        if (isOk) {
          score++;
          catStats[item.cat].ok++;
        }

        const buttons = document.querySelectorAll(`#gq-choices-${idx} button`);
        buttons.forEach(b => {
          b.disabled = true;
          b.classList.remove("selected");
          if (b.textContent === item.correct) b.classList.add("correct");
          else if (b.textContent === chosen && !isOk) b.classList.add("wrong");
        });

        const fb = document.getElementById(`gq-fb-${idx}`);
        if (isOk) {
          fb.className = "exo-feedback ok";
          fb.innerHTML = `✅ <strong>Correct !</strong> ${item.exp}`;
        } else {
          fb.className = "exo-feedback ko";
          fb.innerHTML = `❌ <strong>${chosen ? "Pas tout à fait." : "Non répondu."}</strong> Attendu : <strong>${item.correct}</strong> — ${item.exp}`;
        }
      });

      const total = currentGlobalSet.length;
      const pct = Math.round((score / total) * 100);
      const filterLabel = document.getElementById("gq-filter").value;

      const grid = document.getElementById("gq-summary-grid");
      grid.innerHTML = `
        <div class="summary-box">
          <div class="big">${score} / ${total}</div>
          <div class="small">Score global (${pct} %)</div>
        </div>
      `;

      Object.entries(catStats).forEach(([cat, st]) => {
        grid.innerHTML += `
          <div class="summary-box">
            <div class="big">${st.ok} / ${st.total}</div>
            <div class="small">${cat}</div>
          </div>
        `;
      });

      let advice = "";
      if (pct >= 85) advice = "🚀 Excellent résultat ! Tu es prête à repasser le test diagnostic de base pour valider ton nouveau niveau.";
      else if (pct >= 65) advice = "👍 Belle progression ! Relis les quelques erreurs en rouge puis régénère une série pour ancrer les règles.";
      else advice = "💪 Continue sur ta lancée ! Reprends les séances du programme correspondantes, puis retente une série.";

      document.getElementById("gq-advice").textContent = advice;
      const summary = document.getElementById("gq-summary");
      summary.classList.add("show");
      summary.scrollIntoView({ behavior: "smooth", block: "nearest" });

      saveGlobalHistory(score, total, pct, filterLabel);
    }

    function getGlobalHistory() {
      try { return JSON.parse(localStorage.getItem("anglais_gq_history_v4") || "[]"); }
      catch (e) { return []; }
    }

    function saveGlobalHistory(score, total, pct, theme) {
      try {
        const hist = getGlobalHistory();
        const dateStr = new Date().toLocaleDateString("fr-FR");
        hist.unshift({ score, total, pct, theme: theme === "all" ? "Global" : theme, date: dateStr });
        localStorage.setItem("anglais_gq_history_v4", JSON.stringify(hist.slice(0, 12)));
        renderGlobalHistory();
        refreshExportReport(false);
      } catch (e) {}
    }

    function renderGlobalHistory() {
      const el = document.getElementById("gq-history-chips");
      const hist = getGlobalHistory();
      if (!hist.length) {
        el.textContent = "Aucun QCM validé pour le moment.";
        return;
      }
      el.innerHTML = hist.slice(0, 6).map((h, i) =>
        `<span class="history-chip">${i === 0 ? "Dernier : " : ""}${h.score}/${h.total} (${h.pct}%)${h.theme ? " · " + h.theme : ""}</span>`
      ).join(" ");
    }

    const baselineQuestions = [
      { id: 1, cat: "Grammaire", lvl: "A1", q: "She ___ to work by train every morning.", options: ["go", "goes", "is going", "going"], answer: 1 },
      { id: 2, cat: "Grammaire", lvl: "A2", q: "We ___ a great movie last night.", options: ["have seen", "saw", "seen", "were see"], answer: 1 },
      { id: 3, cat: "Grammaire", lvl: "B1", q: "I ___ in this company since 2022.", options: ["work", "am working", "have worked", "worked"], answer: 2 },
      { id: 4, cat: "Grammaire", lvl: "B1", q: "If I ___ more free time, I would learn to play the piano.", options: ["have", "had", "would have", "will have"], answer: 1 },
      { id: 5, cat: "Grammaire", lvl: "B2", q: "By the time we arrived at the station, the train ___.", options: ["already left", "has already left", "had already left", "was leaving"], answer: 2 },
      { id: 6, cat: "Grammaire", lvl: "C1", q: "Not only ___ the deadline, but she also exceeded expectations.", options: ["she met", "did she meet", "she did meet", "met she"], answer: 1 },
      { id: 7, cat: "Vocabulaire", lvl: "A2", q: "Could you ___ me a favor and close the window?", options: ["make", "do", "give", "take"], answer: 1 },
      { id: 8, cat: "Vocabulaire", lvl: "B1", q: "Faux ami : « I'm not sure where he lives ___. » (actuellement)", options: ["actually", "currently", "eventually", "sensibly"], answer: 1 },
      { id: 9, cat: "Vocabulaire", lvl: "B1", q: "The meeting was ___ until next Tuesday because the manager was sick.", options: ["put off", "put on", "put out", "put up"], answer: 0 },
      { id: 10, cat: "Vocabulaire", lvl: "B2", q: "After months of negotiations, they ___ reached an agreement. (finalement)", options: ["actually", "currently", "eventually", "possibly"], answer: 2 },
      { id: 11, cat: "Vocabulaire", lvl: "C1", q: "His explanation was so ___ that everyone left the room even more confused.", options: ["concise", "convoluted", "compelling", "candid"], answer: 1 },
      { id: 12, cat: "Syntaxe", lvl: "A2", q: "The conference starts ___ Monday morning ___ 9:00 AM.", options: ["in / at", "on / at", "at / on", "on / in"], answer: 1 },
      { id: 13, cat: "Syntaxe", lvl: "B1", q: "I'm really looking forward to ___ you next week.", options: ["see", "seeing", "saw", "be seeing"], answer: 1 },
      { id: 14, cat: "Syntaxe", lvl: "B2", q: "She suggested ___ a taxi instead of waiting for the bus.", options: ["to take", "taking", "us to take", "take"], answer: 1 },
      { id: 15, cat: "Syntaxe", lvl: "B2", q: "Despite ___ very tired, he finished the report on time.", options: ["he was", "of being", "being", "to be"], answer: 2 },
      { id: 16, cat: "Compréhension", lvl: "B1", q: "Why is the move to the new office delayed?", options: ["Employees asked to stay longer in the old office.", "There was a delay in electrical inspections.", "The furniture hasn't been delivered yet.", "Claire is on vacation until November 4th."], answer: 1 },
      { id: 17, cat: "Compréhension", lvl: "B1", q: "What is true about working remotely on Fridays?", options: ["It is temporarily suspended until the move.", "Employees must ask Claire for permission first.", "Employees can keep doing it without prior approval.", "It is mandatory on October 30th."], answer: 2 },
      { id: 18, cat: "Compréhension", lvl: "B2", q: "What does the phrase 'no later than October 30th' mean?", options: ["After October 30th", "Only on October 30th", "On or before October 30th", "Between October 30th and November 4th"], answer: 2 }
    ];

    let retakeAnswers = {};
    let retakeGraded = false;

    function toggleRetakeTest() {
      const area = document.getElementById("retake-area");
      const btn = document.getElementById("btn-toggle-retake");
      const isShowing = area.classList.toggle("show");
      btn.textContent = isShowing ? "Masquer le test de base" : "🚀 Lancer le test de base";
      if (isShowing && document.getElementById("rt-questions-part1").innerHTML === "") {
        initRetakeTest();
      }
    }

    function initRetakeTest() {
      retakeAnswers = {};
      retakeGraded = false;
      document.getElementById("rt-submit-btn").disabled = false;
      document.getElementById("rt-summary").classList.remove("show");

      const p1 = document.getElementById("rt-questions-part1");
      const p2 = document.getElementById("rt-questions-part2");
      p1.innerHTML = "";
      p2.innerHTML = "";

      baselineQuestions.forEach((item, idx) => {
        const div = document.createElement("div");
        div.className = "exo-item";
        div.innerHTML = `
          <div class="exo-head">
            <span class="exo-prompt">${item.id}. ${item.q}</span>
            <div style="display:flex; gap:6px;">
              <span class="tag tag-cat">${item.cat}</span>
              <span class="tag tag-lvl">${item.lvl}</span>
            </div>
          </div>
          <div class="exo-choices" id="rt-choices-${idx}">
            ${item.options.map((opt, oIdx) => `
              <button type="button" class="choice-btn" onclick="selectRetakeAnswer(${idx}, ${oIdx}, this)">${opt}</button>
            `).join("")}
          </div>
        `;
        if (item.id <= 15) p1.appendChild(div);
        else p2.appendChild(div);
      });

      updateRetakeProgress();
    }

    function selectRetakeAnswer(qIdx, oIdx, btn) {
      if (retakeGraded) return;
      retakeAnswers[qIdx] = oIdx;
      const buttons = document.querySelectorAll(`#rt-choices-${qIdx} button`);
      buttons.forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      updateRetakeProgress();
    }

    function updateRetakeProgress() {
      const answered = Object.keys(retakeAnswers).length;
      const pct = Math.round((answered / baselineQuestions.length) * 100);
      document.getElementById("rt-progress-label").textContent = `${answered} / ${baselineQuestions.length} répondues`;
      document.getElementById("rt-progress-bar").style.width = pct + "%";
    }

    function estimateLevel(score, total) {
      const ratio = score / total;
      if (ratio < 0.30) return "A1 (Débutant)";
      if (ratio < 0.50) return "A2 (Élémentaire)";
      if (ratio < 0.72) return "B1 (Intermédiaire)";
      if (ratio < 0.89) return "B2 (Intermédiaire avancé)";
      return "C1 (Avancé)";
    }

    function gradeRetakeTest() {
      if (retakeGraded) return;
      retakeGraded = true;
      document.getElementById("rt-submit-btn").disabled = true;

      let score = 0;
      const catStats = {};
      const missed = [];

      baselineQuestions.forEach((item, idx) => {
        if (!catStats[item.cat]) catStats[item.cat] = { ok: 0, total: 0 };
        catStats[item.cat].total++;

        const chosenIdx = retakeAnswers[idx];
        const isOk = chosenIdx === item.answer;
        if (isOk) {
          score++;
          catStats[item.cat].ok++;
        } else {
          missed.push(`Q${item.id} (${item.cat} ${item.lvl}) : attendu "${item.options[item.answer]}"`);
        }

        const buttons = document.querySelectorAll(`#rt-choices-${idx} button`);
        buttons.forEach((b, oIdx) => {
          b.disabled = true;
          b.classList.remove("selected");
          if (oIdx === item.answer) b.classList.add("correct");
          else if (oIdx === chosenIdx && !isOk) b.classList.add("wrong");
        });
      });

      const pct = Math.round((score / baselineQuestions.length) * 100);
      const level = estimateLevel(score, baselineQuestions.length);
      const diff = score - 7;
      const diffText = diff > 0 ? `+${diff} pts vs test initial` : (diff === 0 ? "Même score qu'au départ" : `${diff} pts vs test initial`);

      const grid = document.getElementById("rt-summary-grid");
      grid.innerHTML = `
        <div class="summary-box">
          <div class="big">${score} / 18</div>
          <div class="small">Nouveau score (${pct} %)</div>
        </div>
        <div class="summary-box">
          <div class="big" style="font-size:1.05rem; padding-top:5px;">${level}</div>
          <div class="small">${diffText}</div>
        </div>
      `;
      Object.entries(catStats).forEach(([cat, st]) => {
        grid.innerHTML += `
          <div class="summary-box">
            <div class="big">${st.ok} / ${st.total}</div>
            <div class="small">${cat}</div>
          </div>
        `;
      });

      const msgEl = document.getElementById("rt-comparison-msg");
      if (diff >= 5) msgEl.textContent = `🎉 Énorme progression (${diffText}) ! Tu peux copier ton historique pour qu'on passe au niveau supérieur.`;
      else if (diff > 0) msgEl.textContent = `👏 Bravo, tu as battu ton score initial (${diffText}) ! Continue sur cette lancée.`;
      else msgEl.textContent = `💪 Pas de souci, continue les séances de 20 min et le QCM Global, puis retente dans quelques jours !`;

      const summary = document.getElementById("rt-summary");
      summary.classList.add("show");
      summary.scrollIntoView({ behavior: "smooth", block: "nearest" });

      saveRetakeHistory({
        date: new Date().toLocaleDateString("fr-FR"),
        score,
        total: baselineQuestions.length,
        pct,
        level,
        catStats,
        missed
      });
    }

    function getRetakeHistory() {
      try { return JSON.parse(localStorage.getItem("anglais_retake_history_v5") || "[]"); }
      catch (e) { return []; }
    }

    function saveRetakeHistory(entry) {
      try {
        const hist = getRetakeHistory();
        hist.unshift(entry);
        localStorage.setItem("anglais_retake_history_v5", JSON.stringify(hist.slice(0, 10)));
        updateRetakeKPI();
        refreshExportReport(false);
      } catch (e) {}
    }

    function updateRetakeKPI() {
      const hist = getRetakeHistory();
      const valEl = document.getElementById("kpi-best-retake");
      const subEl = document.getElementById("kpi-best-retake-sub");
      if (!hist.length) {
        valEl.textContent = "—";
        subEl.textContent = "Pas encore repassé";
        return;
      }
      const best = hist.reduce((a, b) => (b.score > a.score ? b : a), hist[0]);
      const diff = best.score - 7;
      valEl.textContent = `${best.score} / 18`;
      subEl.textContent = `${best.pct} % (${diff >= 0 ? "+" : ""}${diff} pts · ${best.level.split(" ")[0]})`;
    }

    function buildExportReportText() {
      const dayLabels = {
        "day-lun": "Lundi (Grammaire)",
        "day-mar": "Mardi (Vocabulaire)",
        "day-mer": "Mercredi (Emails & Syntaxe)",
        "day-jeu": "Jeudi (Phrasal verbs & Écoute)",
        "day-ven": "Vendredi (Pratique active)"
      };
      const doneDays = checkIds.filter(id => {
        const el = document.getElementById(id);
        return el && el.checked;
      }).map(id => dayLabels[id]);

      const knownCards = flashcards.filter(c => fcStatus[c.id] === "known").map(c => c.en);
      const reviewCards = flashcards.filter(c => fcStatus[c.id] === "review").map(c => c.en);

      const gqHist = getGlobalHistory();
      const rtHist = getRetakeHistory();

      const mondaySentences = ["lun-s1", "lun-s2", "lun-s3", "lun-s4", "lun-s5"]
        .map((id, i) => {
          const v = (document.getElementById(id)?.value || "").trim();
          return v ? `  ${i + 1}. ${v}` : null;
        }).filter(Boolean);

      const emailDraft = (document.getElementById("mer-email")?.value || "").trim();

      const lines = [
        "=== HISTORIQUE & SUIVI PROGRESSION ANGLAIS ===",
        `Date d'export : ${new Date().toLocaleDateString("fr-FR")}`,
        "Score diagnostic initial (27/12/2026) : 7/18 (39%) - Niveau A2",
        "",
        "--- 1. SÉANCES DU PROGRAMME VALIDÉES ---",
        `Progression semaine : ${doneDays.length}/5 séances`,
        doneDays.length ? doneDays.map(d => `- [x] ${d}`).join("\n") : "- Aucune séance cochée pour le moment.",
        "",
        "--- 2. FLASHCARDS VOCABULAIRE PRO ---",
        `Connues (${knownCards.length}/${flashcards.length}) : ${knownCards.length ? knownCards.join(", ") : "Aucune"}`,
        `À revoir (${reviewCards.length}/${flashcards.length}) : ${reviewCards.length ? reviewCards.join(", ") : "Aucune"}`,
        "",
        "--- 3. HISTORIQUE QCM GLOBAL RÉGÉNÉRABLE ---",
        gqHist.length
          ? gqHist.map(h => `- ${h.date || "Session"} | ${h.theme || "Global"} : ${h.score}/${h.total} (${h.pct}%)`).join("\n")
          : "- Aucun QCM global validé pour le moment.",
        "",
        "--- 4. RETEST DU DIAGNOSTIC DE BASE (18 QCM) ---",
        rtHist.length
          ? rtHist.map(r => {
              const cats = Object.entries(r.catStats || {}).map(([c, s]) => `${c} ${s.ok}/${s.total}`).join(", ");
              const missedTxt = r.missed && r.missed.length ? `\n  Erreurs restantes : ${r.missed.join(" | ")}` : "\n  Aucune erreur !";
              return `- ${r.date} : ${r.score}/${r.total} (${r.pct}%) - ${r.level} [${cats}]${missedTxt}`;
            }).join("\n")
          : "- Test de base pas encore repassé.",
        "",
        "--- 5. PRODUCTIONS ÉCRITES (À CORRIGER SI BESOIN) ---",
        "Phrases du Lundi :",
        mondaySentences.length ? mondaySentences.join("\n") : "  (Non rempli)",
        "",
        "Email pro du Mercredi :",
        emailDraft ? emailDraft : "  (Non rempli)",
        "==============================================",
        "Merci d'analyser ma progression, de corriger mes phrases/emails si remplis, et d'adapter mon prochain programme !"
      ];

      return lines.join("\n");
    }

    function refreshExportReport(showFlash) {
      const doneCount = checkIds.filter(id => document.getElementById(id)?.checked).length;
      const knownCount = Object.values(fcStatus).filter(v => v === "known").length;
      const gqHist = getGlobalHistory();
      const rtHist = getRetakeHistory();
      const avgGq = gqHist.length
        ? Math.round(gqHist.reduce((acc, h) => acc + h.pct, 0) / gqHist.length) + " %"
        : "—";

      const grid = document.getElementById("live-progress-grid");
      grid.innerHTML = `
        <div class="summary-box">
          <div class="big">${doneCount} / 5</div>
          <div class="small">Séances cochées</div>
        </div>
        <div class="summary-box">
          <div class="big">${knownCount} / ${flashcards.length}</div>
          <div class="small">Flashcards connues</div>
        </div>
        <div class="summary-box">
          <div class="big">${gqHist.length}</div>
          <div class="small">QCM globaux (moy. ${avgGq})</div>
        </div>
        <div class="summary-box">
          <div class="big">${rtHist.length ? rtHist[0].score + "/18" : "—"}</div>
          <div class="small">Dernier retest base</div>
        </div>
      `;

      document.getElementById("export-report-box").value = buildExportReportText();
      if (showFlash) {
        const fb = document.getElementById("export-copy-fb");
        fb.textContent = "✅ Aperçu actualisé !";
        fb.style.display = "inline";
        setTimeout(() => fb.style.display = "none", 2000);
      }
    }

    function copyProgressReport() {
      refreshExportReport(false);
      const textarea = document.getElementById("export-report-box");
      textarea.select();
      navigator.clipboard.writeText(textarea.value).then(() => {
        const fb = document.getElementById("export-copy-fb");
        fb.textContent = "✅ Historique copié dans le presse-papiers !";
        fb.style.display = "inline";
        setTimeout(() => fb.style.display = "none", 3000);
      });
    }

    function downloadProgressReport() {
      refreshExportReport(false);
      const text = document.getElementById("export-report-box").value;
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `suivi_anglais_${new Date().toISOString().slice(0, 10)}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }

    const flashcards = [
      { id: 0, en: "Currently", fr: "Actuellement (en ce moment)", ex: "We are currently updating our website." },
      { id: 1, en: "Actually", fr: "En fait / En réalité (faux ami !)", ex: "I thought he was British, but actually he's Irish." },
      { id: 2, en: "Eventually", fr: "Finalement / À la fin (faux ami !)", ex: "After two hours, we eventually found a solution." },
      { id: 3, en: "Do someone a favor", fr: "Rendre service à quelqu'un", ex: "Could you do me a favor and send the file?" },
      { id: 4, en: "Make a decision", fr: "Prendre une décision", ex: "We need to make a decision before Friday." },
      { id: 5, en: "No later than...", fr: "Au plus tard le...", ex: "Please reply no later than October 30th." },
      { id: 6, en: "Put off", fr: "Reporter / Remettre à plus tard", ex: "Let's put off the meeting until next week." },
      { id: 7, en: "Look forward to + V-ing", fr: "Avoir hâte de...", ex: "I look forward to hearing from you." },
      { id: 8, en: "Despite + Nom / V-ing", fr: "Malgré... (jamais « despite of »)", ex: "Despite being tired, he finished the report." },
      { id: 9, en: "Follow up (on / with)", fr: "Faire un suivi / Relancer", ex: "I'm writing to follow up on my previous email." }
    ];

    let fcIndex = 0;
    let fcFlipped = false;
    let fcStatus = {};

    function loadFlashcardStatus() {
      try { fcStatus = JSON.parse(localStorage.getItem("anglais_fc_status") || "{}"); } catch (e) {}
    }
    function saveFlashcardStatus() {
      try { localStorage.setItem("anglais_fc_status", JSON.stringify(fcStatus)); } catch (e) {}
      refreshExportReport(false);
    }

    function renderCard() {
      const card = flashcards[fcIndex];
      const tag = document.getElementById("fc-side-tag");
      const main = document.getElementById("fc-main");
      const ex = document.getElementById("fc-example");

      if (!fcFlipped) {
        tag.textContent = `CARTE ${fcIndex + 1} / ${flashcards.length} · ANGLAIS (CLIQUE POUR RETOURNER)`;
        main.textContent = card.en;
        ex.textContent = "Devine le sens en français puis clique...";
      } else {
        tag.textContent = `CARTE ${fcIndex + 1} / ${flashcards.length} · TRADUCTION & EXEMPLE`;
        main.textContent = card.fr;
        ex.textContent = `« ${card.ex} »`;
      }

      const knownCount = Object.values(fcStatus).filter(v => v === "known").length;
      const reviewCount = Object.values(fcStatus).filter(v => v === "review").length;
      document.getElementById("fc-stats").textContent =
        `Progression : ${knownCount} connue(s) · ${reviewCount} à revoir`;
    }

    function flipCard() { fcFlipped = !fcFlipped; renderCard(); }
    function nextCard() { fcIndex = (fcIndex + 1) % flashcards.length; fcFlipped = false; renderCard(); }
    function prevCard() { fcIndex = (fcIndex - 1 + flashcards.length) % flashcards.length; fcFlipped = false; renderCard(); }
    function markCard(status) { fcStatus[flashcards[fcIndex].id] = status; saveFlashcardStatus(); nextCard(); }

    function renderFridayReview() {
      const box = document.getElementById("friday-review-list");
      const toReview = flashcards.filter(c => fcStatus[c.id] === "review");
      const list = toReview.length > 0 ? toReview : flashcards.slice(0, 6);

      box.innerHTML = list.map(c => `
        <div class="rule-pill">
          <strong>${c.en}</strong>
          <div>${c.fr}</div>
          <div style="color:var(--muted); font-size:0.83rem; margin-top:4px;"><em>${c.ex}</em></div>
        </div>
      `).join("");
    }

    const shadowLines = [
      { en: "Hi team, I'm currently working on the schedule for next week.", fr: "Salut l'équipe, je travaille actuellement sur le planning de la semaine prochaine." },
      { en: "Despite having a busy morning, I managed to follow up with our client.", fr: "Malgré une matinée chargée, j'ai réussi à relancer notre client." },
      { en: "They asked us to put off the presentation until Thursday afternoon.", fr: "Ils nous ont demandé de reporter la présentation à jeudi après-midi." },
      { en: "I suggest sending them the updated slides no later than Wednesday at five.", fr: "Je suggère de leur envoyer les slides à jour au plus tard mercredi à 17h." },
      { en: "I'll bring up the budget question during our call. Looking forward to seeing you all!", fr: "J'aborderai la question du budget pendant notre appel. Au plaisir de tous vous voir !" }
    ];

    let showTr = true;

    function renderShadowList() {
      const container = document.getElementById("shadow-list");
      container.innerHTML = shadowLines.map((line, idx) => `
        <div class="shadow-line">
          <p>
            <strong>${idx + 1}.</strong> ${line.en}
            <span class="tr" style="display:${showTr ? 'block' : 'none'}">${line.fr}</span>
          </p>
          <button type="button" class="btn btn-sm" onclick="speakLine(${idx})">🔊 Répéter</button>
        </div>
      `).join("");
    }

    function toggleTranslations() { showTr = !showTr; renderShadowList(); }

    function speakText(text) {
      if (!("speechSynthesis" in window)) {
        alert("La synthèse vocale n'est pas disponible sur ce navigateur.");
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = parseFloat(document.getElementById("speech-rate").value || "0.95");
      window.speechSynthesis.speak(utter);
    }

    function speakLine(idx) { speakText(shadowLines[idx].en); }
    function playAllShadow() { speakText(shadowLines.map(l => l.en).join(" ")); }
    function stopAudio() { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }

    const checkIds = ["day-lun", "day-mar", "day-mer", "day-jeu", "day-ven"];
    const noteIds = ["lun-s1", "lun-s2", "lun-s3", "lun-s4", "lun-s5", "mer-email"];

    function saveChecks() {
      const state = {};
      checkIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) state[id] = el.checked;
      });
      try { localStorage.setItem("anglais_plan_checks_v3", JSON.stringify(state)); } catch (e) {}
      refreshExportReport(false);
    }

    function loadChecks() {
      try {
        const saved = JSON.parse(localStorage.getItem("anglais_plan_checks_v3") || "{}");
        checkIds.forEach(id => {
          const el = document.getElementById(id);
          if (el && saved[id]) el.checked = true;
        });
      } catch (e) {}
    }

    function completeDay(checkboxId, btn) {
      const cb = document.getElementById(checkboxId);
      if (cb) { cb.checked = true; saveChecks(); }
      const original = btn.textContent;
      btn.textContent = "🎉 Journée cochée dans le programme !";
      setTimeout(() => { btn.textContent = original; }, 2500);
    }

    function saveNotes() {
      const data = {};
      noteIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) data[id] = el.value;
      });
      try { localStorage.setItem("anglais_plan_notes_v3", JSON.stringify(data)); } catch (e) {}
      refreshExportReport(false);
    }

    function loadNotes() {
      try {
        const saved = JSON.parse(localStorage.getItem("anglais_plan_notes_v3") || "{}");
        noteIds.forEach(id => {
          const el = document.getElementById(id);
          if (el && saved[id]) el.value = saved[id];
        });
      } catch (e) {}
    }

    function toggleEl(id) { document.getElementById(id).classList.toggle("show"); }

    ["lundi", "mardi", "mercredi", "jeudi", "vendredi"].forEach(renderQuiz);
    loadFlashcardStatus();
    renderCard();
    renderShadowList();
    loadChecks();
    loadNotes();
    renderFridayReview();
    generateGlobalQuiz();
    renderGlobalHistory();
    updateRetakeKPI();
    refreshExportReport(false);
