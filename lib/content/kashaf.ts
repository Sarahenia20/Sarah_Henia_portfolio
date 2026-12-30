// Extra sections that only the campaign case study (slug market-intelligence) has: the three ideas, the technical
// structure, the poster, the finder's eval loop, how it was built, the honest status. English, French and Arabic;
// Sarah reviews FR and AR. Facts: the project's campaign design, decisions and changelog, Nov 2026.
// House rules: no em dashes, no client name, no partner or lead company names, no repository link,
// and no counts or numbers on this page (no test counts, no decision-record counts, no thresholds).
import type { Locale } from "@/lib/i18n/config"

// The full-screen architecture page. The project is the Agentic Campaign System; Kashaf is only one agent.
export const kashafPoster = "/work/agentic-campaign-architecture.html"

const en = {
  posterTitle: "The AI agent stack",
  posterHint: "The body that stayed when the flow became campaigns: the agents, one graph, one door, one person. Hover or tap a tile to see what it is and why it is there. \"Play the life of a campaign\" walks one campaign from the news to the CRM.",
  posterOpen: "Open full screen",
  ideasTitle: "Three ideas hold it together",
  ideas: [
    ["One decision, where money and contact happen", "A person approves a lead, with the checks shown at a glance. After that, everything before Launch is prepared automatically and spends nothing, and one person makes one decision per campaign: launch it or drop it. Every button records who pressed it and why. The AI never records a decision for anyone."],
    ["Rules in the database, not in prompts", "A rule that lives only in a prompt can be skipped. The database itself refuses a send for a campaign that was not launched, and keeps \"go away\" permanent. Who may approve, by cost and role, is decided in code and checked again on every press."],
    ["Economics, and a loop that measures them", "Every campaign is costed before anything is spent: contacts, people's time and AI calls, weighed against the replies it can expect. Reply rates start as labelled guesses. After enough people and their reply window, the measured rate replaces the guess."],
  ] as [string, string][],
  techTitle: "Technical structure",
  techIntro: "The same system, layer by layer, from the news coming in to the tools that act.",
  tech: [
    ["Sources and ingest", [
      "An allow-list of news sites, approved by a person.",
      "A safe fetcher: public hosts only, with size and type limits.",
      "Text is cleaned, de-duplicated by content hash, and failures are quarantined. Every article is stored word for word, with its URL and fetch time.",
    ]],
    ["Understanding", [
      "An in-house scikit-learn classifier, trained on labelled articles, filters cheaply first.",
      "A model extracts a card through Instructor: the exact schema or nothing.",
      "Code checks that the quoted sentence appears word for word. No proof, no card.",
    ]],
    ["Resolution", [
      "Each company is matched to one graph node by exact name, a known alias or a close name.",
      "A new name stays a candidate until a person confirms it.",
      "Duplicates are merged by a person.",
    ]],
    ["One memory: the knowledge graph (SurrealDB)", [
      "Nodes for organizations, people, sources, items, signals, pillars, opportunities, campaigns, interactions and decisions.",
      "Every fact has an edge back to its article, and one company is one node. No separate vector store, cache or agent state.",
      "The schema file is the source of truth, and the Pydantic models must match it exactly.",
    ]],
    ["The agents", [
      "Kashaf turns articles into events matched to a partner product, and finds who to reach.",
      "Qalam drafts, runs code checks, gets a second model's check and revises; nothing is stored half-checked. It writes with {first_name} and {company} placeholders and can be steered with a brief.",
      "Mizan's score is arithmetic, not a model, so it can be taken apart. The AI judge reads the article on its own, never sees the finder's reasoning, and only recommends.",
      "Orchestration is a small in-house loop with hard stops: goal met, step budget, token budget.",
    ]],
    ["One door: the gateway", [
      "Kong in front of LiteLLM, then OpenRouter, then the models. Claude reads, drafts and judges; GPT checks and stands by; Gemini makes fast decisions.",
      "Each agent has its own key, budget and rate limit. The contact-data API and the LinkedIn outreach tool also go through Kong, which holds their credentials. No Python code does.",
      "A live check proves it: no key is refused, a wrong key is refused, there is no way around it, and a real call returns an answer with its cost.",
    ]],
    ["The console", [
      "FastAPI and Jinja, in English and Arabic (right to left).",
      "Login with approver roles: marketing lead and head of marketing. Every action is a same-origin POST.",
      "Configuration shows only \"connected: yes or no\". The console never touches a key.",
    ]],
    ["Tools that act", [
      "Odoo CRM over XML-RPC, through a dedicated least-privilege user that can only read and create, plus an allow-list in code: two locks. Odoo 18 also needs write rights to create a contact; that right is added only when a client chooses it.",
      "Outreach by email over SMTP; replies are read from the outreach mailbox. A LinkedIn outreach route through Kong is built but was not connected in the pilot.",
      "Placeholders are filled per person just before sending. A message that still has one is refused.",
    ]],
    ["Triggers", [
      "A scheduled run every morning.",
      "The campaign batch, twice a week.",
    ]],
    ["Observability and evaluation", [
      "Every model call is an OpenTelemetry span in Phoenix, with its cost.",
      "Every card carries its prompt, classifier and source-list versions, and its confidence.",
      "A labelled set, a quality page, a model bake-off, and a red-team suite that attacks the real pipeline.",
    ]],
    ["Engineering discipline", [
      "Automated tests against a real test database, with model calls mocked.",
      "Boundary tests fail the build if a key is read outside its tool, a vendor SDK is imported outside the gateway client, or the client's name appears in code.",
      "Numbered decision records: context, decision, consequences.",
    ]],
    ["The client is data", [
      "One profile per client: name, description, services, industries, countries.",
      "Partner profiles: what each one solves, who buys it, the news that triggers it, the typical deal. Plus the campaign rules.",
      "All editable in Settings and read by every agent on its next run. A new client needs no code change.",
    ]],
  ] as [string, string[]][],
  evalTitle: "How the finder got better, and how I know",
  evalIntro:
    "Before the rewiring, Kashaf found leads, and its quality was built on evaluation. That loop still holds for the finder: every change is measured against the last, article by article. The agent never grades itself: code checks the exact rules, a stronger model judges the fuzzy quality, and a person audits the judge.",
  evalSteps: [
    ["Measure", "The finder was measured against a stronger AI judge on the same real articles, whose labels I accepted as the reference: agreement with that judge, not accuracy against human labels. It missed nothing, but it raised too many false alarms."],
    ["Read the failures", "The false alarms had a pattern: regulator announcements and vendor news read as a buyer's need."],
    ["Change one thing", "One rule in the finder's prompt: a regulator's or a vendor's announcement is a lead only if a named buyer has a need."],
    ["Compare, article by article", "The rule removed some false alarms, but it also dropped real leads, one of them already approved by a person. On average it looked like a cleanup; article by article, it would have cost real deals. Not promoted: the loop stopped it before it shipped."],
  ] as [string, string][],
  evalNote:
    "Promoting a change is a builder's decision, recorded in a decision file, not a click in the console. The campaigns add a second loop on the business side: once real campaigns finish, their measured reply rates replace the starting estimates. The next idea, A/B testing messages, needs enough people per version to tell a real difference from noise, so it waits for real campaigns. Built to learn, waiting for real campaigns to learn from.",
  roleTitle: "How it was built",
  role: [
    "I was the architect and owner. I defined the problem, and when the first stakeholder demo showed the system answered the wrong question, I redesigned it around campaigns: the flow, the data model, the rules, and the order of the build steps. I wrote every decision down with its reason, filled the gaps the client left with defaults marked as such, and reviewed every step before it was merged. A second AI reviewed each step, and every tool choice or rule change is a numbered decision record.",
    "The code was written by AI coding agents (Claude Code) that I directed, and I say that plainly because it is part of the skill. The build steps ran as separate agents in isolated git worktrees, in parallel, and were then merged and tested together. What made that work was the architecture: a shared data model first, one decision record and its tests per step, and rules the agents could not bend. The same rule applies to my tools as to the product: an AI proposes, a person decides.",
  ],
  statusTitle: "Where it stands",
  numbersCaption: "As of November 2026",
  numbers: [] as [string, string][],
  done: [
    "The full path from news to CRM, with the lead approval and the CRM write. Leads are already written to the CRM.",
    "The campaign pipeline, its rules, its scoring and its learning.",
    "The console, redesigned around one path after user feedback.",
    "The first live run on real news. It found real events and matched them to partner products.",
  ],
  notYet: [
    "The contact-data and outreach accounts are not connected in the pilot. The console marks them \"switch this on\".",
    "No real reply numbers yet.",
    "Won or lost does not come back from the CRM yet.",
    "No access by company (multi-tenant) yet.",
    "No A/B testing of messages yet.",
    "Not deployed to a server yet.",
  ],
  doneLabel: "Built",
  notYetLabel: "Not yet",
  shotsTitle: "Screenshots",
}

export type KashafExtras = typeof en

const fr: KashafExtras = {
  posterTitle: "La pile d'agents IA",
  posterHint: "Le corps qui est resté quand le flux est devenu des campagnes : les agents, un graphe, une porte, une personne. Survolez ou touchez une tuile pour voir ce que c'est et pourquoi elle est là. « Play the life of a campaign » fait suivre à une campagne tout son parcours, de l'actualité au CRM.",
  posterOpen: "Ouvrir en plein écran",
  ideasTitle: "Trois idées tiennent le tout",
  ideas: [
    ["Une seule décision, là où l'argent et le contact entrent en jeu", "Une personne valide une piste, avec les vérifications visibles d'un coup d'œil. Ensuite, tout ce qui précède le lancement est préparé automatiquement et ne dépense rien, et une personne prend une seule décision par campagne : la lancer ou l'abandonner. Chaque bouton enregistre qui l'a pressé et pourquoi. L'IA n'enregistre jamais une décision à la place de quelqu'un."],
    ["Les règles dans la base de données, pas dans les prompts", "Une règle qui ne vit que dans un prompt peut être contournée. La base de données elle-même refuse un envoi pour une campagne qui n'a pas été lancée, et garde « laissez-moi tranquille » pour toujours. Qui peut valider, selon le coût et le rôle, est décidé dans le code et revérifié à chaque appui."],
    ["L'économie, et une boucle qui la mesure", "Chaque campagne est chiffrée avant toute dépense : les contacts, le temps des personnes et les appels d'IA, face aux réponses qu'elle peut espérer. Les taux de réponse commencent comme des hypothèses signalées. Après assez de personnes et leur délai de réponse, le taux mesuré remplace l'hypothèse."],
  ],
  techTitle: "Structure technique",
  techIntro: "Le même système, couche par couche, de l'arrivée de l'actualité jusqu'aux outils qui agissent.",
  tech: [
    ["Sources et collecte", [
      "Une liste blanche de sites d'actualité, validée par une personne.",
      "Un collecteur sûr : hôtes publics uniquement, avec des limites de taille et de type.",
      "Le texte est nettoyé, dédoublonné par empreinte du contenu, et les échecs sont mis en quarantaine. Chaque article est stocké mot pour mot, avec son URL et sa date de collecte.",
    ]],
    ["Compréhension", [
      "Un classifieur scikit-learn maison, entraîné sur des articles étiquetés, filtre d'abord à faible coût.",
      "Un modèle extrait une fiche via Instructor : le schéma exact ou rien.",
      "Le code vérifie que la phrase citée apparaît mot pour mot. Pas de preuve, pas de fiche.",
    ]],
    ["Résolution", [
      "Chaque entreprise est associée à un seul nœud du graphe, par nom exact, alias connu ou nom proche.",
      "Un nouveau nom reste un candidat jusqu'à ce qu'une personne le confirme.",
      "Les doublons sont fusionnés par une personne.",
    ]],
    ["Une seule mémoire : le graphe de connaissances (SurrealDB)", [
      "Des nœuds pour les organisations, personnes, sources, éléments, signaux, piliers, opportunités, campagnes, interactions et décisions.",
      "Chaque fait a un lien vers son article, et une entreprise est un seul nœud. Pas de base vectorielle, de cache ni d'état d'agent à part.",
      "Le fichier de schéma fait foi, et les modèles Pydantic doivent lui correspondre exactement.",
    ]],
    ["Les agents", [
      "Kashaf transforme les articles en événements associés à un produit partenaire, et trouve qui contacter.",
      "Qalam rédige, passe les vérifications du code, obtient l'avis d'un second modèle et révise ; rien n'est stocké à moitié vérifié. Il écrit avec les champs {first_name} et {company} et peut être orienté par un brief.",
      "Le score de Mizan est de l'arithmétique, pas un modèle, on peut donc le décomposer. Le juge IA lit l'article seul, ne voit jamais le raisonnement du chercheur, et ne fait que recommander.",
      "L'orchestration est une petite boucle maison avec des arrêts stricts : objectif atteint, budget d'étapes, budget de tokens.",
    ]],
    ["Une seule porte : la passerelle", [
      "Kong devant LiteLLM, puis OpenRouter, puis les modèles. Claude lit, rédige et juge ; GPT vérifie et reste en réserve ; Gemini prend les décisions rapides.",
      "Chaque agent a sa propre clé, son budget et sa limite de débit. L'API de données de contact et l'outil de prospection LinkedIn passent aussi par Kong, qui détient leurs identifiants. Aucun code Python ne les détient.",
      "Un test en conditions réelles le prouve : sans clé, refusé ; mauvaise clé, refusé ; aucun moyen de contourner ; un vrai appel renvoie une réponse avec son coût.",
    ]],
    ["La console", [
      "FastAPI et Jinja, en anglais et en arabe (de droite à gauche).",
      "Connexion avec des rôles de validation : responsable marketing et directeur marketing. Chaque action est un POST de même origine.",
      "La configuration n'affiche que « connecté : oui ou non ». La console ne touche jamais une clé.",
    ]],
    ["Les outils qui agissent", [
      "Le CRM Odoo via XML-RPC, par un utilisateur dédié au moindre privilège qui ne peut que lire et créer, plus une liste blanche dans le code : deux verrous. Odoo 18 exige aussi le droit de modification pour créer un contact ; ce droit n'est ajouté que si le client le choisit.",
      "La prospection par e-mail via SMTP ; les réponses sont lues dans la boîte de prospection. Une route de prospection LinkedIn via Kong est construite mais n'a pas été connectée pendant le pilote.",
      "Les champs sont remplis pour chaque personne juste avant l'envoi. Un message qui en contient encore un est refusé.",
    ]],
    ["Déclencheurs", [
      "Une exécution planifiée chaque matin.",
      "Le lot de campagnes, deux fois par semaine.",
    ]],
    ["Observabilité et évaluation", [
      "Chaque appel de modèle est un span OpenTelemetry dans Phoenix, avec son coût.",
      "Chaque fiche porte les versions de son prompt, du classifieur et de la liste de sources, ainsi que sa confiance.",
      "Un jeu étiqueté, une page qualité, une comparaison de modèles, et une suite red-team qui attaque le vrai pipeline.",
    ]],
    ["Discipline d'ingénierie", [
      "Des tests automatisés sur une vraie base de test, avec les appels de modèle simulés.",
      "Des tests de frontière font échouer le build si une clé est lue hors de son outil, si un SDK de fournisseur est importé hors du client de la passerelle, ou si le nom du client apparaît dans le code.",
      "Des registres de décision numérotés : contexte, décision, conséquences.",
    ]],
    ["Le client est une donnée", [
      "Un profil par client : nom, description, services, secteurs, pays.",
      "Des profils partenaires : ce que chacun résout, qui l'achète, l'actualité qui le déclenche, l'affaire type. Plus les règles de campagne.",
      "Tout est modifiable dans les Paramètres et lu par chaque agent à sa prochaine exécution. Un nouveau client ne demande aucune modification du code.",
    ]],
  ],
  evalTitle: "Comment le chercheur s'est amélioré, et comment je le sais",
  evalIntro:
    "Avant la refonte, Kashaf trouvait des pistes, et sa qualité reposait sur l'évaluation. Cette boucle vaut toujours pour le chercheur : chaque changement est mesuré face au précédent, article par article. L'agent ne s'évalue jamais lui-même : le code vérifie les règles exactes, un modèle plus puissant juge la qualité floue, et une personne audite le juge.",
  evalSteps: [
    ["Mesurer", "Le chercheur a été mesuré face à un juge IA plus puissant, sur les mêmes vrais articles, dont j'ai accepté les étiquettes comme référence : un accord avec ce juge, pas une exactitude face à des étiquettes humaines. Il ne ratait rien, mais levait trop de fausses alertes."],
    ["Lire les échecs", "Les fausses alertes suivaient un motif : des annonces de régulateurs et des actualités de fournisseurs lues comme un besoin d'acheteur."],
    ["Changer une seule chose", "Une règle dans le prompt du chercheur : l'annonce d'un régulateur ou d'un fournisseur n'est une piste que si un acheteur nommé a un besoin."],
    ["Comparer, article par article", "La règle a supprimé des fausses alertes, mais elle a aussi fait perdre de vraies pistes, dont une déjà validée par une personne. En moyenne, elle ressemblait à un nettoyage ; article par article, elle aurait coûté de vraies affaires. Non retenue : la boucle l'a arrêtée avant sa mise en service."],
  ],
  evalNote:
    "Retenir un changement est une décision de celle qui construit, consignée dans un registre de décision, pas un clic dans la console. Les campagnes ajoutent une deuxième boucle, côté métier : quand de vraies campagnes se terminent, leurs taux de réponse mesurés remplacent les estimations de départ. L'idée suivante, l'A/B testing des messages, demande assez de personnes par version pour distinguer une vraie différence du bruit, elle attend donc de vraies campagnes. Construit pour apprendre, en attente de vraies campagnes dont apprendre.",
  roleTitle: "Comment il a été construit",
  role: [
    "J'étais l'architecte et la responsable. J'ai défini le problème, et quand la première démo aux parties prenantes a montré que le système répondait à la mauvaise question, je l'ai repensé autour des campagnes : le flux, le modèle de données, les règles et l'ordre des étapes de construction. J'ai consigné chaque décision avec sa raison, comblé les manques laissés par le client avec des valeurs par défaut signalées comme telles, et relu chaque étape avant sa fusion. Une seconde IA a relu chaque étape, et chaque choix d'outil ou changement de règle est un registre de décision numéroté.",
    "Le code a été écrit par des agents de code IA (Claude Code) que j'ai dirigés, et je le dis clairement parce que cela fait partie du savoir-faire. Les étapes de construction ont tourné comme des agents distincts dans des worktrees git isolés, en parallèle, puis ont été fusionnées et testées ensemble. Ce qui a rendu cela possible, c'est l'architecture : un modèle de données partagé d'abord, un registre de décision et ses tests par étape, et des règles que les agents ne pouvaient pas contourner. Mes outils suivent la même règle que le produit : une IA propose, une personne décide.",
  ],
  statusTitle: "Où il en est",
  numbersCaption: "En novembre 2026",
  numbers: [],
  done: [
    "Tout le parcours de l'actualité au CRM, avec la validation des pistes et l'écriture dans le CRM. Des pistes sont déjà écrites dans le CRM.",
    "Le pipeline de campagnes, ses règles, son score et son apprentissage.",
    "La console, repensée autour d'un seul parcours après les retours des utilisateurs.",
    "La première exécution réelle sur de vraies actualités. Elle a trouvé de vrais événements et les a associés à des produits partenaires.",
  ],
  notYet: [
    "Les comptes de données de contact et de prospection ne sont pas connectés dans le pilote. La console les signale par « à activer ».",
    "Pas encore de vrais chiffres de réponse.",
    "Gagné ou perdu ne revient pas encore du CRM.",
    "Pas encore d'accès par entreprise (multi-tenant).",
    "Pas encore d'A/B testing des messages.",
    "Pas encore déployé sur un serveur.",
  ],
  doneLabel: "Construit",
  notYetLabel: "Pas encore",
  shotsTitle: "Captures d'écran",
}

const ar: KashafExtras = {
  posterTitle: "حزمة وكلاء الذكاء الاصطناعي",
  posterHint: "الجسم الذي بقي حين صار المسار حملات: الوكلاء، ورسم واحد، وباب واحد، وإنسان واحد. مرّر المؤشر أو المس أي مربع لترى ما هو ولماذا هو هناك. زر \"Play the life of a campaign\" يأخذ حملة واحدة في رحلتها من الأخبار إلى CRM.",
  posterOpen: "فتح بملء الشاشة",
  ideasTitle: "ثلاث أفكار تجمع النظام",
  ideas: [
    ["قرار واحد، حيث يحدث الإنفاق والتواصل", "يوافق إنسان على الفرصة، مع فحوصها ظاهرة بنظرة واحدة. بعد ذلك يُعَدّ كل ما قبل الإطلاق آلياً دون إنفاق أي شيء، ويتخذ إنسان واحد قراراً واحداً لكل حملة: إطلاقها أو إلغاؤها. كل زر يسجّل من ضغطه ولماذا. والذكاء الاصطناعي لا يسجّل قراراً نيابة عن أحد أبداً."],
    ["القواعد في قاعدة البيانات، لا في الأوامر", "القاعدة التي تعيش في أمر للنموذج وحده يمكن تجاوزها. قاعدة البيانات نفسها ترفض أي إرسال لحملة لم تُطلَق، وتُبقي \"اتركوني وشأني\" دائماً. ومن يحق له الموافقة، حسب التكلفة والدور، يُحدَّد في الكود ويُفحص من جديد عند كل ضغطة."],
    ["الجانب الاقتصادي، وحلقة تقيسه", "تُحسب تكلفة كل حملة قبل إنفاق أي شيء: جهات الاتصال، ووقت الناس، واستدعاءات الذكاء الاصطناعي، مقابل الردود التي يمكن أن تتوقعها. تبدأ معدلات الرد كتخمينات موسومة. وبعد عدد كافٍ من الأشخاص ومهلة ردهم، يحل المعدل المقاس محل التخمين."],
  ],
  techTitle: "البنية التقنية",
  techIntro: "النظام نفسه، طبقة بعد طبقة، من وصول الأخبار إلى الأدوات التي تنفّذ.",
  tech: [
    ["المصادر والجلب", [
      "قائمة مسموح بها من مواقع الأخبار، يوافق عليها إنسان.",
      "جالب آمن: مضيفون علنيون فقط، مع حدود للحجم والنوع.",
      "يُنظَّف النص، وتُزال التكرارات ببصمة المحتوى، وتُعزل الإخفاقات. يُخزَّن كل مقال حرفياً، مع رابطه ووقت جلبه.",
    ]],
    ["الفهم", [
      "مصنِّف داخلي مبني بـ scikit-learn ومدرَّب على مقالات مصنَّفة، يصفّي أولاً بتكلفة منخفضة.",
      "يستخرج نموذج بطاقة عبر Instructor: المخطط بالضبط أو لا شيء.",
      "يتحقق الكود من أن الجملة المقتبسة موجودة حرفياً. لا دليل، لا بطاقة.",
    ]],
    ["التعرّف على الشركات", [
      "تُربط كل شركة بعقدة واحدة في الرسم بالاسم الدقيق، أو باسم بديل معروف، أو باسم قريب.",
      "يبقى الاسم الجديد مرشحاً حتى يؤكده إنسان.",
      "يدمج إنسان الشركات المكررة.",
    ]],
    ["ذاكرة واحدة: الرسم المعرفي (SurrealDB)", [
      "عقد للمؤسسات، والأشخاص، والمصادر، والعناصر، والإشارات، والمحاور، والفرص، والحملات، والتفاعلات، والقرارات.",
      "لكل حقيقة رابط يعود إلى مقالها، والشركة الواحدة عقدة واحدة. لا مخزن متجهات منفصل، ولا ذاكرة مؤقتة، ولا حالة وكيل منفصلة.",
      "ملف المخطط هو المرجع، ويجب أن تطابقه نماذج Pydantic تماماً.",
    ]],
    ["الوكلاء", [
      "يحوّل Kashaf المقالات إلى أحداث مرتبطة بمنتج شريك، ويجد من يجب الوصول إليهم.",
      "يصوغ Qalam المسودة، ويمر بفحوص الكود، ثم بفحص نموذج ثانٍ، ويراجع؛ ولا يُخزَّن شيء نصف مفحوص. يكتب بحقول {first_name} و{company} ويمكن توجيهه بموجز.",
      "درجة Mizan حساب، لا نموذج، لذا يمكن تفكيكها. يقرأ حكم الذكاء الاصطناعي المقال وحده، ولا يرى أبداً تفكير الباحث، ويكتفي بالتوصية.",
      "التنسيق حلقة داخلية صغيرة بحدود صارمة: تحقق الهدف، أو ميزانية الخطوات، أو ميزانية الرموز.",
    ]],
    ["باب واحد: البوابة", [
      "Kong أمام LiteLLM، ثم OpenRouter، ثم النماذج. Claude يقرأ ويصوغ ويحكم؛ وGPT يدقق ويبقى احتياطياً؛ وGemini يتخذ القرارات السريعة.",
      "لكل وكيل مفتاحه وميزانيته وحد طلباته. وواجهة بيانات جهات الاتصال وأداة التواصل عبر LinkedIn تمران أيضاً عبر Kong، الذي يحمل معرّفات اعتمادها. لا يحملها أي كود Python.",
      "فحص حيّ يثبت ذلك: بلا مفتاح يُرفض، والمفتاح الخطأ يُرفض، ولا طريق للالتفاف، والاستدعاء الحقيقي يعيد إجابة مع تكلفتها.",
    ]],
    ["الواجهة", [
      "FastAPI وJinja، بالإنجليزية والعربية (من اليمين إلى اليسار).",
      "تسجيل دخول بأدوار موافقة: مسؤول التسويق ورئيس التسويق. كل إجراء طلب POST من المصدر نفسه.",
      "الإعدادات لا تُظهر إلا \"متصل: نعم أو لا\". والواجهة لا تلمس أي مفتاح أبداً.",
    ]],
    ["الأدوات التي تنفّذ", [
      "Odoo CRM عبر XML-RPC، من خلال مستخدم مخصص بأقل الصلاحيات لا يستطيع إلا القراءة والإنشاء، وقائمة مسموح بها في الكود: قفلان. ويحتاج Odoo 18 أيضاً إلى صلاحية التعديل لإنشاء جهة اتصال؛ ولا تُضاف هذه الصلاحية إلا إذا اختارها العميل.",
      "التواصل بالبريد الإلكتروني عبر SMTP، وتُقرأ الردود من صندوق بريد التواصل. ومسار التواصل عبر LinkedIn من خلال Kong مبنيّ لكنه لم يُوصَل خلال التجربة.",
      "تُملأ الحقول لكل شخص قبل الإرسال مباشرة. والرسالة التي ما زال فيها حقل تُرفض.",
    ]],
    ["المشغّلات", [
      "تشغيل مجدول كل صباح.",
      "دفعة الحملات، مرتين في الأسبوع.",
    ]],
    ["المراقبة والتقييم", [
      "كل استدعاء نموذج span في OpenTelemetry يظهر في Phoenix، مع تكلفته.",
      "تحمل كل بطاقة إصدارات أمرها والمصنِّف وقائمة المصادر، ودرجة ثقتها.",
      "مجموعة مصنَّفة، وصفحة جودة، ومقارنة بين النماذج، ومجموعة red-team تهاجم المسار الحقيقي.",
    ]],
    ["الانضباط الهندسي", [
      "اختبارات آلية على قاعدة بيانات اختبار حقيقية، مع محاكاة استدعاءات النماذج.",
      "اختبارات الحدود تُفشل البناء إذا قُرئ مفتاح خارج أداته، أو استُورد SDK لمورد خارج عميل البوابة، أو ظهر اسم العميل في الكود.",
      "سجلات قرار مرقّمة: السياق، والقرار، والعواقب.",
    ]],
    ["العميل بيانات", [
      "ملف واحد لكل عميل: الاسم، والوصف، والخدمات، والقطاعات، والبلدان.",
      "ملفات الشركاء: ما يحله كل منتج، ومن يشتريه، والأخبار التي تستدعيه، والصفقة النموذجية. إضافة إلى قواعد الحملات.",
      "كل ذلك قابل للتعديل في الإعدادات، ويقرؤه كل وكيل في تشغيله التالي. العميل الجديد لا يحتاج إلى أي تغيير في الكود.",
    ]],
  ],
  evalTitle: "كيف تحسّن الباحث، وكيف أعرف ذلك",
  evalIntro:
    "قبل إعادة التصميم، كان Kashaf يجد الفرص، وكانت جودته مبنية على التقييم. وما زالت هذه الحلقة قائمة بالنسبة للباحث: كل تغيير يُقاس مقابل سابقه، مقالاً بمقال. الوكيل لا يقيّم نفسه أبداً: الكود يفحص القواعد الدقيقة، ونموذج أقوى يحكم على الجودة غير المحددة، وإنسان يراجع الحكم.",
  evalSteps: [
    ["القياس", "قيس الباحث مقابل حكم ذكاء اصطناعي أقوى على المقالات الحقيقية نفسها، قبلتُ تصنيفاته كمرجع: أي توافق مع هذا الحكم، لا دقة مقابل تصنيفات بشرية. لم يفوّته شيء، لكنه أطلق إنذارات كاذبة كثيرة."],
    ["قراءة الأخطاء", "الإنذارات الكاذبة كان لها نمط: إعلانات جهات تنظيمية وأخبار موردين قُرئت كحاجة لدى مشترٍ."],
    ["تغيير شيء واحد", "قاعدة واحدة في أمر الباحث: إعلان جهة تنظيمية أو مورد لا يكون فرصة إلا إذا كانت لدى مشترٍ مسمّى حاجة."],
    ["المقارنة مقالاً بمقال", "أزالت القاعدة بعض الإنذارات الكاذبة، لكنها أسقطت أيضاً فرصاً حقيقية، إحداها وافق عليها إنسان بالفعل. في المتوسط بدت كتنظيف؛ ومقالاً بمقال كانت ستكلّف صفقات حقيقية. لم تُعتمد: أوقفتها الحلقة قبل إطلاقها."],
  ],
  evalNote:
    "اعتماد تغيير قرار يتخذه من يبني النظام، ويُسجَّل في ملف قرار، وليس نقرة في الواجهة. وتضيف الحملات حلقة ثانية في الجانب التجاري: حين تنتهي حملات حقيقية، تحل معدلات الرد المقاسة محل التقديرات الأولية. الفكرة التالية، اختبار A/B للرسائل، تحتاج إلى عدد كافٍ من الأشخاص لكل نسخة للتمييز بين فرق حقيقي وضجيج، لذا تنتظر حملات حقيقية. مبني ليتعلّم، وينتظر حملات حقيقية يتعلّم منها.",
  roleTitle: "كيف بُني",
  role: [
    "كنت مصمّمة البنية والمسؤولة عن المشروع. حددت المشكلة، وحين أظهر أول عرض لأصحاب المصلحة أن النظام يجيب عن السؤال الخطأ، أعدت تصميمه حول الحملات: المسار، ونموذج البيانات، والقواعد، وترتيب خطوات البناء. دوّنت كل قرار مع سببه، وسددت الفجوات التي تركها العميل بقيم افتراضية معلنة بوصفها كذلك، وراجعت كل خطوة قبل دمجها. وراجع ذكاء اصطناعي ثانٍ كل خطوة، وكل اختيار لأداة أو تغيير لقاعدة سجل قرار مرقّم.",
    "كتب الكود وكلاء برمجة بالذكاء الاصطناعي (Claude Code) وجّهتهم، وأقول ذلك بوضوح لأنه جزء من المهارة. عملت خطوات البناء كوكلاء منفصلين في git worktrees معزولة، بالتوازي، ثم دُمجت واختُبرت معاً. وما جعل ذلك ممكناً هو المعمارية: نموذج بيانات مشترك أولاً، وسجل قرار واختباراته لكل خطوة، وقواعد لا يستطيع الوكلاء ليّها. وتخضع أدواتي للقاعدة نفسها التي يخضع لها المنتج: الذكاء الاصطناعي يقترح، والإنسان يقرر.",
  ],
  statusTitle: "أين وصل",
  numbersCaption: "حتى نوفمبر 2026",
  numbers: [],
  done: [
    "المسار الكامل من الأخبار إلى CRM، مع الموافقة على الفرص والكتابة في CRM. وقد كُتبت فرص في CRM بالفعل.",
    "مسار الحملات، وقواعده، وتقييمه، وتعلّمه.",
    "الواجهة، وقد أُعيد تصميمها حول مسار واحد بعد ملاحظات المستخدمين.",
    "أول تشغيل فعلي على أخبار حقيقية. وجد أحداثاً حقيقية وربطها بمنتجات الشركاء.",
  ],
  notYet: [
    "حسابات بيانات جهات الاتصال والتواصل غير متصلة في المرحلة التجريبية. وتُظهرها الواجهة بعبارة \"فعّل هذا\".",
    "لا أرقام ردود حقيقية بعد.",
    "نتيجة الفوز أو الخسارة لا تعود من CRM بعد.",
    "لا وصول حسب الشركة (تعدد المستأجرين) بعد.",
    "لا اختبار A/B للرسائل بعد.",
    "لم يُنشر على خادم بعد.",
  ],
  doneLabel: "تم بناؤه",
  notYetLabel: "ليس بعد",
  shotsTitle: "لقطات الشاشة",
}

const byLocale: Partial<Record<Locale, KashafExtras>> = { en, fr, ar }

export function kashafExtras(locale: Locale): KashafExtras {
  return byLocale[locale] ?? en
}

// Screenshots go in public/images/kashaf/. Add an entry here when Sarah sends one.
// Check every image for client names, company names from the leads, emails and keys before adding it.
export const kashafShots: { src: string; caption: string; width: number; height: number }[] = []
