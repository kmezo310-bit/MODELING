/**
 * Modeling & Simulation — course content aligned with the study guide / textbook outline.
 * Each concept includes EN+AR explanation and a short quiz.
 */
const CHAPTERS = [
  {
    id: 1,
    icon: "📚",
    title: "Introduction & Systems",
    titleAr: "المقدمة والأنظمة",
    badge: "Chapter 1",
    concepts: [
      {
        id: "c1_1",
        icon: "🔬",
        en: "Simulation, Model & Modeling",
        ar: "المحاكاة والنموذج والنمذجة",
        explain: {
          en: "A <strong>system</strong> is something in the real world we study. A <strong>model</strong> is a simplification that keeps essential features. <strong>Modeling</strong> is representing the system with a tool (equations, diagrams, or code). <strong>Simulation</strong> imitates the operation of a real-world process or system over time.",
          ar: "النظام جزء من الواقع نريد دراسته. النموذج تبسيط يحتفظ بالجوانب الأساسية. النمذجة تمثيل النظام بأداة (معادلات، رسوم، برنامج). المحاكاة تقليد تشغيل عملية أو نظام حقيقي عبر الزمن."
        },
        quiz: {
          q: "What best defines a simulation?",
          qAr: "أي عبارة تعرّف المحاكاة بأدق شكل؟",
          answer: "Imitation of a real-world process over time",
          options: ["A static diagram only", "Imitation of a real-world process over time", "Collecting field data only", "Writing objectives only"]
        }
      },
      {
        id: "c1_2",
        icon: "🎯",
        en: "Goals of Modeling & Simulation",
        ar: "أهداف النمذجة والمحاكاة",
        explain: {
          en: "Models support many <strong>what-if</strong> questions: simulate potential changes and predict their impact, find adequate parameters before implementation, act as an <strong>analysis</strong> tool (effect of changes) or a <strong>design</strong> tool (performance of a new system). It is often better to simulate before building the real system.",
          ar: "النماذج تدعم أسئلة «ماذا لو؟»: محاكاة تغييرات محتملة وتقدير أثرها، اختيار معلمات قبل التنفيذ، أداة تحليل (أثر التغييرات) أو تصميم (أداء نظام جديد). غالباً الأفضل المحاكاة قبل البناء الفعلي."
        },
        quiz: {
          q: "Simulation is often used as a design tool to…",
          qAr: "تُستخدم المحاكاة كأداة تصميم من أجل…",
          answer: "Predict performance of a new system",
          options: ["Replace verification", "Predict performance of a new system", "Eliminate data collection", "Avoid documentation"]
        }
      },
      {
        id: "c1_3",
        icon: "✅",
        en: "When Simulation IS Appropriate",
        ar: "متى تكون المحاكاة مناسبة",
        explain: {
          en: "Useful when internal interactions are complex; environmental changes must be studied; important inputs need exploration; new designs must be tested before implementation; experimentation is <strong>risky</strong> (damage, safety) or <strong>expensive</strong> (e.g. satellites); visualization helps; or the system is too complex for closed-form analysis alone.",
          ar: "مناسبة عند التعقيد الداخلي، دراسة البيئة، استكشاف المدخلات، اختبار تصميم جديد، مخاطرة أو تكلفة عالية للتجربة الحقيقية، الحاجة للتصور، أو تعقيد يصعب حله تحليلياً فقط."
        },
        whenToUse: ["Complex interactions", "Risky or costly real experiments", "New design before implementation"],
        quiz: {
          q: "Simulation is especially appropriate when real experiments are…",
          qAr: "المحاكاة مناسبة خاصة عندما تكون التجارب الحقيقية…",
          answer: "Risky or very expensive",
          options: ["Always free", "Risky or very expensive", "Never needed", "Only for trivial problems"]
        }
      },
      {
        id: "c1_4",
        icon: "❌",
        en: "When Simulation is NOT Appropriate",
        ar: "متى لا تكون المحاكاة مناسبة",
        explain: {
          en: "Skip simulation when the problem is solvable by <strong>common sense</strong>, when an <strong>analytical</strong> solution exists, when direct experiments are <strong>easier</strong>, when <strong>cost exceeds savings</strong>, or when time/resources for modeling are unavailable.",
          ar: "لا داعي للمحاكاة إن حُلّت المشكلة بالمنطق، أو وُجد حل تحليلي، أو التجربة المباشرة أسهل، أو التكلفة أكبر من الفائدة، أو لا يتوفر وقت/موارد كافية."
        },
        quiz: {
          q: "Simulation is usually NOT the first choice when…",
          qAr: "المحاكاة ليست الخيار الأول عندما…",
          answer: "A simple analytical solution exists",
          options: ["The system is stochastic", "A simple analytical solution exists", "Queues are present", "Random inputs are needed"]
        }
      },
      {
        id: "c1_5",
        icon: "⚖️",
        en: "Advantages & Disadvantages",
        ar: "المزايا والعيوب",
        explain: {
          en: "<strong>Advantages:</strong> test hypotheses, compress or expand time, study variable interactions and importance, test layouts and hardware designs, answer what-if questions. <strong>Disadvantages:</strong> modeling needs training, results can be hard to interpret, time-consuming and costly, sometimes used when analysis would suffice.",
          ar: "مزايا: اختبار فرضيات، ضغط/تمديد الزمن، فهم المتغيرات والتفاعل، اختبار تصاميم، أسئلة ماذا لو. عيوب: تحتاج تدريباً، تفسير النتائج قد يكون صعباً، مكلفة وزمنية، قد تُستخدم رغم وجود حل تحليلي."
        },
        quiz: {
          q: "Which is a typical disadvantage of simulation?",
          qAr: "أي مما يلي من عيوب المحاكاة الشائعة؟",
          answer: "Results can be difficult to interpret",
          options: ["Always instant to build", "Results can be difficult to interpret", "Never needs data", "Cannot model uncertainty"]
        }
      },
      {
        id: "c1_6",
        icon: "⚙️",
        en: "Entities, Attributes, Activities, State & Events",
        ar: "الكيانات والصفات والأنشطة والحالة والأحداث",
        explain: {
          en: "<strong>Entity:</strong> object of interest (machine, customer). <strong>Attribute:</strong> property (speed, balance). <strong>Activity:</strong> duration (welding, deposit). <strong>State:</strong> variables describing the system at a time (# busy tellers, queue length). <strong>Event:</strong> instantaneous occurrence that may change state. <strong>Exogenous</strong> events come from the environment; <strong>endogenous</strong> events occur inside the system.",
          ar: "كيان: موضوع الاهتمام. صفة: خاصية. نشاط: فترة زمنية. حالة: متغيرات تصف النظام في لحظة. حدث: تغيير فوري محتمل. خارجي من البيئة، داخلي داخل النظام."
        },
        quiz: {
          q: "A customer arrival in a bank model is typically…",
          qAr: "وصول عميل في نموذج بنك يُعد عادةً…",
          answer: "An exogenous event",
          options: ["An endogenous event", "An exogenous event", "An attribute", "A steady-state equation"]
        }
      },
      {
        id: "c1_7",
        icon: "🔄",
        en: "Discrete, Continuous & Hybrid Systems",
        ar: "أنظمة متقطعة ومستمرة وهجينة",
        explain: {
          en: "<strong>Discrete:</strong> state changes only at discrete times (queues, traffic lights). <strong>Continuous:</strong> state evolves continuously (water behind a dam, battery charge). <strong>Hybrid:</strong> combines both (e.g. traffic flow with traffic lights).",
          ar: "متقطع: تتغير الحالة عند أزمنة منفصلة (طوابير). مستمر: يتغير باستمرار (منسوب ماء، شحن). هجين: الجمع بينهما."
        },
        quiz: {
          q: "A bank queue with customer arrivals is best classified as…",
          qAr: "طابور بنك بوصولات عملاء يُصنَّف كـ…",
          answer: "A discrete-state system",
          options: ["A continuous-state system", "A discrete-state system", "A static Monte Carlo only", "A non-system"]
        }
      },
      {
        id: "c1_8",
        icon: "🧩",
        en: "Physical, Conceptual & Coupled Classifications",
        ar: "تصنيفات فيزيائية ومفاهيمية ومرتبطة",
        explain: {
          en: "<strong>Physical systems:</strong> variables measurable with instruments (electrical, mechanical…). <strong>Conceptual systems:</strong> qualitative/imaginary measures (social, economic…). <strong>Esoteric:</strong> hardest to measure. By event coupling: <strong>independent</strong> (no effect), <strong>cascaded</strong> (one-way chain), <strong>coupled</strong> (mutual effect). Components may be static vs dynamic, linear vs nonlinear, deterministic vs stochastic.",
          ar: "فيزيائي: قابل للقياس. مفاهيمي: نوعي. غامض: صعب القياس. مستقل/متسلسل/مرتبط حسب تأثير الأحداث. مكوّنات ساكنة أو ديناميكية، خطية أو غير خطية، حتمية أو عشوائية."
        },
        quiz: {
          q: "If A affects B, B affects C, but not vice versa, the system is…",
          qAr: "إذا أثّر A على B وB على C دون عكس ذلك فالنظام…",
          answer: "Cascaded",
          options: ["Independent", "Cascaded", "Coupled", "Static Monte Carlo"]
        }
      },
      {
        id: "c1_9",
        icon: "🎲",
        en: "Static vs Dynamic; Deterministic vs Stochastic Models",
        ar: "نماذج ساكنة/ديناميكية وحتمية/عشوائية",
        explain: {
          en: "A <strong>static</strong> simulation (often Monte Carlo) represents a system at a point in time. <strong>Dynamic</strong> models evolve over time (e.g. bank 9am–4pm). <strong>Deterministic</strong> models have no random inputs. <strong>Stochastic</strong> models include random variables (typical queueing models).",
          ar: "المحاكاة الساكنة (مثل مونت كارلو) لحظة زمنية. الديناميكية تتطور مع الزمن. الحتمية بلا مدخلات عشوائية. العشوائية تتضمن متغيرات عشوائية (طوابير)."
        },
        quiz: {
          q: "A queueing model with random interarrivals is…",
          qAr: "نموذج طابور بزمن وصول عشوائي هو…",
          answer: "Stochastic",
          options: ["Deterministic", "Stochastic", "Always static only", "Non-dynamic"]
        }
      },
      {
        id: "c1_10",
        icon: "📋",
        en: "The 12 Steps of a Simulation Study",
        ar: "الاثنا عشر خطوة لدراسة المحاكاة",
        explain: {
          en: "1 Problem formulation · 2 Objectives & project plan · 3 Model conceptualization · 4 Data collection · 5 Model translation (software) · 6 <strong>Verification</strong> — did we build the model <em>right</em>? · 7 <strong>Validation</strong> — did we build the <em>right</em> model? · 8 Experimental design · 9 Production runs & analysis · 10 More runs? · 11 Documentation & reporting · 12 Implementation.",
          ar: "صياغة المشكلة، الأهداف والخطة، تصور النموذج، جمع البيانات، الترجمة للبرنامج، التحقق (هل بنيناه صحيحاً؟)، الصحة (هل النموذج يمثل الواقع المطلوب؟)، التصميم التجريبي، التشغيل والتحليل، تشغيلات إضافية؟، التوثيق والتقارير، التنفيذ."
        },
        steps: [
          "Problem formulation — clear statement agreed with stakeholders",
          "Objectives & overall project plan — is simulation appropriate?",
          "Model conceptualization — start simple, add complexity only as needed",
          "Data collection — start early alongside model building",
          "Model translation — code or simulation software",
          "Verification — program matches intended logic and inputs",
          "Validation — compare model behavior to the real system; iterate",
          "Experimental design — alternatives, run length, replications, warm-up",
          "Production runs and analysis — estimate performance measures",
          "More runs? — decide if additional experiments are needed",
          "Documentation & reporting — program docs + progress history",
          "Implementation — depends on quality of all previous steps"
        ],
        quiz: {
          q: "Verification asks: …",
          qAr: "التحقق Verification يسأل: …",
          answer: "Did we build the model right? (program correct)",
          options: ["Did we collect enough data?", "Did we build the model right? (program correct)", "Did we implement the report?", "Is the random seed prime?"]
        }
      },
      {
        id: "c1_11",
        icon: "✔️",
        en: "Validation vs Verification",
        ar: "الصحة مقابل التحقق",
        explain: {
          en: "<strong>Verification</strong> checks the computer program against the conceptual model. <strong>Validation</strong> compares model outputs to real system behavior and refines the model until accuracy is acceptable. They answer different questions.",
          ar: "التحقق: هل البرنامج يطابق النموذج المفاهيمي؟ الصحة: هل النموذج يمثل النظام الحقيقي عبر مقارنة السلوك وتحسينه حتى تقبل الدقة."
        },
        quiz: {
          q: "Validation primarily concerns…",
          qAr: "التحقق من الصحة Validation يعنى أساساً…",
          answer: "Whether the model represents the real system acceptably",
          options: ["Compiler speed", "Whether the model represents the real system acceptably", "Font size in reports", "Whether code has zero bugs only"]
        }
      }
    ]
  },
  {
    id: 2,
    icon: "🎲",
    title: "Probability for Simulation",
    titleAr: "الاحتمالات في المحاكاة",
    badge: "Chapter 2",
    concepts: [
      {
        id: "c2_1",
        icon: "🎯",
        en: "Sample Space & Events",
        ar: "فضاء العينة والأحداث",
        explain: {
          en: "A <strong>random experiment</strong> has known possible outcomes but uncertain result before running. The <strong>sample space S</strong> is the set of all outcomes (discrete: finite/countable; continuous: intervals of reals). An <strong>event E</strong> is a subset of S. For <strong>equally likely</strong> outcomes with |S| = N, each outcome has probability 1/N.",
          ar: "تجربة عشوائية: نتائج معروفة لكن النتيجة قبل التنفيذ غير مؤكدة. فضاء العينة S كل النتائج الممكنة. الحدث E جزء من S. إن تساوت الاحتمالات فاحتمال كل نتيجة = 1/N."
        },
        example: {
          q: "Coin tossed twice. |S|?",
          sol: "S = {HH, HT, TH, TT}\n|S| = 4 equally likely outcomes."
        },
        quiz: {
          q: "Two fair coin tosses: P(at least one Head) = ?",
          qAr: "عملتان عادلتان: احتمال ظهور رأس واحد على الأقل؟",
          answer: "3/4",
          options: ["1/4", "1/2", "3/4", "1"]
        }
      },
      {
        id: "c2_2",
        icon: "📐",
        en: "Probability of an Event (Discrete)",
        ar: "الاحتمال الأساسي",
        explain: {
          en: "Probability is basically a fraction. It measures the 'part' (what you want) out of the 'whole' (everything that could happen). If all outcomes are equally likely, you just count your specific event's outcomes and divide by total outcomes.",
          ar: "الاحتمال في الأساس هو كسر. يقيس 'الجزء' (الذي تريده) من 'الكل' (كل ما يمكن أن يحدث). إذا كانت جميع النتائج متساوية الفرص، تقوم فقط بعدّ نتائج حدثك الخاص وتقسمها على إجمالي النتائج."
        },
        formula: {
          label: "Basic Probability",
          body: "P(E) = n(E) / n(S)",
          vars: [
            { name: "P(E)", desc: "Probability of Event E (احتمال وقوع الحدث E)" },
            { name: "n(E)", desc: "Number of outcomes where E happens (عدد النتائج التي يتحقق فيها الحدث E)" },
            { name: "n(S)", desc: "Total number of possible outcomes in the Sample Space (العدد الإجمالي لكل النتائج الممكنة في فضاء العينة)" }
          ],
          note: "Why? It's the ratio of favorable outcomes to all possible outcomes. (لماذا؟ إنها نسبة النتائج المطلوبة من الكل)."
        },
        whenToUse: [
          "Use it for simple, single-step events where all possibilities are known and equally likely.<br>استخدمه في الأحداث البسيطة وذات الخطوة الواحدة، حيث تكون جميع الاحتمالات معروفة ومتساوية الفرص."
        ],
        steps: [
          "List all possible outcomes to find n(S).<br>اكتب كل النتائج الممكنة لإيجاد n(S).",
          "List the outcomes that match your event to find n(E).<br>اكتب النتائج التي تطابق حدثك لإيجاد n(E).",
          "Divide n(E) by n(S).<br>اقسم n(E) على n(S)."
        ],
        example: {
          q: "When rolling a die, what is the probability of getting a prime number?<br>عند رمي حجر نرد، ما احتمال ظهور عدد أولي؟",
          sol: "Sample Space (S) = {1, 2, 3, 4, 5, 6} ➔ n(S) = 6\nEvent (E) = {2, 3, 5} ➔ n(E) = 3\nP(E) = 3 / 6 = 0.5"
        },
        quiz: {
          q: "P(prime number on a die) = ?",
          qAr: "ما احتمال ظهور عدد أولي على النرد؟",
          answer: "3/6 = 0.5",
          options: ["1/6", "2/6", "3/6 = 0.5", "4/6"]
        }
      },
      {
        id: "c2_3",
        icon: "🔗",
        en: "Conditional Probability",
        ar: "الاحتمال الشرطي",
        explain: {
          en: "The logic is that the 'Sample Space' has shrunk. Because event A already happened, we only care about the universe where A exists. So we take the intersection (where both happen) and divide it by the new restricted universe (A).",
          ar: "الفكرة هنا هي أن 'فضاء العينة' قد تقلص. لأن الحدث A قد وقع بالفعل، نحن نهتم فقط بالعالم الذي يوجد فيه A. لذلك نأخذ التقاطع (حيث يقع الاثنان معاً) ونقسمه على العالم الجديد المقيد (A)."
        },
        formula: {
          label: "Conditional Probability",
          body: "P(B|A) = P(A ∩ B) / P(A)",
          vars: [
            { name: "P(B|A)", desc: "Probability of B given A occurred (احتمال B بشرط حدوث A)" },
            { name: "P(A ∩ B)", desc: "Probability of A and B together (احتمال وقوعهما معاً)" },
            { name: "P(A)", desc: "Probability of condition A (احتمال الشرط)" }
          ],
          note: "Denominator re-normalizes to the conditional world where A is true. (المقام يمثل فضاء العينة الجديد المحدود)."
        },
        whenToUse: [
          "Use when one event's occurrence depends on another, usually hinted by words like 'Given that' or 'If we know that'.<br>نستخدمه عندما يعتمد وقوع حدث على حدث آخر، ويُلمح له بكلمات مثل 'بشرط أن' أو 'إذا علمنا أن'."
        ],
        steps: [
          "Identify the condition (Event A) and the target event (Event B), then calculate P(A).<br>حدد الشرط (A) والحدث المستهدف (B)، ثم احسب P(A).",
          "Find the outcomes that are in BOTH A and B, then calculate P(A∩B).<br>أوجد النتائج المشتركة بين A و B، ثم احسب P(A∩B).",
          "Divide the intersection probability by P(A).<br>اقسم احتمال التقاطع على P(A)."
        ],
        example: {
          q: "When rolling a die, what is the probability of getting a number > 3 GIVEN it is even?<br>عند رمي نرد، ما احتمال ظهور عدد أكبر من 3 بشرط أنه زوجي؟",
          sol: "Condition A (Even) = {2, 4, 6} ➔ P(A) = 3/6\nIntersection A∩B (Even AND > 3) = {4, 6} ➔ P(A∩B) = 2/6\nP(B|A) = (2/6) / (3/6) = 2/3"
        },
        quiz: {
          q: "If A and B are independent, P(A∩B) = ?",
          qAr: "إذا كانا مستقلين، فـ P(A∩B) = ؟",
          answer: "P(A) × P(B)",
          options: ["P(A)+P(B)", "P(A)×P(B)", "P(A|B)", "0"]
        }
      },
      {
        id: "c2_4",
        icon: "📊",
        en: "Discrete Random Variables & PMF",
        ar: "متغير عشوائي متقطع ودالة الكتلة PMF",
        explain: {
          en: "A <strong>random variable X</strong> maps outcomes to real numbers. Discrete X has finite or countably infinite range. The <strong>PMF</strong> p(x) = P(X=x) satisfies Σ p(x) = 1.",
          ar: "المتغير العشوائي يعرّف رقماً لكل نتيجة. المتقطع له عدد نتائج عدّ أو لا نهائي قابل للعد. دالة الكتلة p(x)=P(X=x) ومجموعها 1."
        },
        quiz: {
          q: "For a valid discrete PMF, we must have…",
          qAr: "لتكون PMF صحيحة يجب أن…",
          answer: "All p(x) ≥ 0 and Σ p(x) = 1",
          options: ["Σ p(x) = 0", "All p(x) ≥ 0 and Σ p(x) = 1", "p(x) > 1 allowed", "Only two outcomes"]
        }
      },
      {
        id: "c2_5",
        icon: "📈",
        en: "CDF & Continuous Random Variables",
        ar: "دالة التوزيع التراكمي والمتغير المستمر",
        explain: {
          en: "The <strong>CDF</strong> F(x) = P(X ≤ x) is non-decreasing with limits 0 and 1. For <strong>continuous</strong> X, P(X=x)=0 for any exact x; probabilities come from integrals of a <strong>PDF</strong> f(x) ≥ 0 with ∫ f = 1.",
          ar: "F(x)=P(X≤x) غير تنازلي. للمتغير المستمر احتمال قيمة مفردة صفر؛ الاحتمالات من تكامل كثافة f(x) غير سالبة ومجموع التكامل 1."
        },
        formula: {
          label: "Interval probability",
          body: "P(a < X < b) = ∫_a^b f(x) dx",
          vars: [{ name: "f(x)", desc: "Probability density function (PDF)" }],
          note: "F′(x) = f(x) when derivative exists."
        },
        quiz: {
          q: "For a continuous random variable, P(X = 3) is…",
          qAr: "للمتغير المستمر، P(X=3) يساوي…",
          answer: "0",
          options: ["1", "0.5", "0", "f(3) always"]
        }
      },
      {
        id: "c2_6",
        icon: "📉",
        en: "Mean, Variance & Standard Deviation",
        ar: "المتوسط والتباين والانحراف المعياري",
        explain: {
          en: "Expected value is a weighted average. Instead of dividing by the count, we multiply each value by its probability (weight). Variance measures how far values spread from the mean.",
          ar: "القيمة المتوقعة هي متوسط مُرجح. بدلاً من القسمة على العدد، نضرب كل قيمة في احتمالها (وزنها). التباين يقيس مدى تشتت القيم عن المتوسط."
        },
        formula: {
          label: "Mean & Variance",
          body: "E(X) = Σ [ x · p(x) ]\nVar(X) = E(X²) - [E(X)]²\nσ = √Var(X)",
          vars: [
            { name: "x", desc: "Value of the random variable (قيمة المتغير العشوائي)" },
            { name: "p(x)", desc: "Probability of that value (الاحتمال الخاص بهذه القيمة)" },
            { name: "E(X)", desc: "Expected Value / Mean (القيمة المتوقعة أو المتوسط)" },
            { name: "Var(X)", desc: "Variance (التباين، مقياس التشتت)" }
          ],
          note: "Variance simplifies mathematically to E(X²) minus the square of E(X). (التباين يبسط رياضياً إلى E(X²) ناقص مربع المتوسط)."
        },
        whenToUse: [
          "Used to find the long-term average of a random experiment (Mean) and how spread out it is (Variance).<br>يُستخدم لمعرفة المتوسط المتوقع لتجربة عشوائية، ومدى تشتتها (التباين)."
        ],
        steps: [
          "To find E(X), multiply each 'x' by its 'p(x)' and sum them up.<br>لإيجاد E(X)، اضرب كل x في p(x) واجمع النواتج.",
          "Square each 'x', multiply by 'p(x)', and sum to find E(X²).<br>ربع كل x واضربها في p(x) واجمع لإيجاد E(X²).",
          "Subtract the square of E(X) from E(X²) to get Variance.<br>اطرح مربع E(X) من E(X²) لتحصل على التباين."
        ],
        example: {
          q: "Given x={1,2,3} and p(x)={0.2, 0.5, 0.3}. Calculate Variance.<br>لدينا x={1,2,3} و p(x)={0.2, 0.5, 0.3}. احسب التباين.",
          sol: "E(X) = (1×0.2) + (2×0.5) + (3×0.3) = 0.2 + 1.0 + 0.9 = 2.1\nE(X²) = (1²×0.2) + (2²×0.5) + (3²×0.3) = 0.2 + 2.0 + 2.7 = 4.9\nVar(X) = 4.9 - (2.1)² = 4.9 - 4.41 = 0.49"
        },
        quiz: {
          q: "Var(X) equals…",
          qAr: "Var(X) يساوي…",
          answer: "E(X²) − [E(X)]²",
          options: ["E(X)²", "E(X²) − [E(X)]²", "√E(X)", "E(X)/σ"]
        }
      }
    ]
  },
  {
    id: 3,
    icon: "🏦",
    title: "Queueing Simulation",
    titleAr: "محاكاة الطوابير",
    badge: "Chapter 3",
    concepts: [
      {
        id: "c3_1",
        icon: "📋",
        en: "Queueing System Structure",
        ar: "هيكل نظام الطابور",
        explain: {
          en: "Key pieces: <strong>calling population</strong> (finite/infinite), <strong>system capacity</strong>, <strong>arrival process</strong> (often interarrival times), <strong>queue behavior</strong> (balk, renege, jockey), <strong>queue discipline</strong> (FIFO, LIFO, SIRO, SPT, priorities), and <strong>service mechanism</strong> with service times S₁,S₂,… (often i.i.d.).",
          ar: "مجتمع النداء، السعة، عملية الوصول (زمن بين وصولات)، سلوك الطابور (انسحاب…)، انضباط الطابور (FIFO…)، آلية الخدمة وأزمنة الخدمة."
        },
        quiz: {
          q: "FIFO means…",
          qAr: "FIFO تعني…",
          answer: "First-in-first-out service order",
          options: ["Fastest idle first out", "First-in-first-out service order", "Random service", "Priority by payment only"]
        }
      },
      {
        id: "c3_2",
        icon: "🔤",
        en: "Kendall Notation A/B/c/N/K",
        ar: "تسمية كندال A/B/c/N/K",
        explain: {
          en: "Standard shorthand: <strong>A</strong> interarrival-time distribution, <strong>B</strong> service-time distribution, <strong>c</strong> parallel servers, <strong>N</strong> system capacity, <strong>K</strong> calling population size (finite vs ∞ in assumptions).",
          ar: "A توزيع زمن الوصول، B توزيع الخدمة، c عدد الخوادم المتوازية، N سعة النظام، K حجم مجتمع النداء."
        },
        formula: {
          label: "Kendall A/B/c/N/K",
          body: "Example: M/M/1 → Markovian arrivals, Markovian services, 1 server",
          vars: [
            { name: "c", desc: "Number of parallel servers" },
            { name: "N", desc: "Max customers allowed in system (queue + service)" }
          ],
          note: "M often denotes exponential (memoryless) in classical queueing notation."
        },
        quiz: {
          q: "In A/B/c/N/K, the letter c stands for…",
          qAr: "في A/B/c/N/K الرمز c يعني…",
          answer: "Number of parallel servers",
          options: ["Service cost", "Number of parallel servers", "Capacity of one server only", "Customer patience"]
        }
      },
      {
        id: "c3_3",
        icon: "⏱️",
        en: "Single-Server Queue",
        ar: "حسابات الخادم الواحد",
        explain: {
          en: "The core logic is the max() function. A server can only start serving when TWO conditions are met: the customer has arrived, AND the server is free (previous customer left). Whichever happens later determines the start time.",
          ar: "الفكرة الجوهرية هي دالة max(). لا يمكن للخادم أن يبدأ إلا عند تحقق شرطين: أن يكون الزبون قد وصل، وأن يكون الخادم متفرغاً. أيهما يحدث متأخراً يحدد وقت البداية."
        },
        formula: {
          label: "Queue Calculations",
          body: "Service Begin = max(Arrival Time, Previous Service End)\nWait in Queue = Service Begin - Arrival Time\nService End = Service Begin + Service Duration",
          vars: [
            { name: "Arrival Time", desc: "When the customer arrives (وقت وصول الزبون)" },
            { name: "Previous Service End", desc: "When the server finishes with the previous customer (وقت انتهاء خدمة الزبون السابق)" },
            { name: "Service Duration", desc: "How long the service takes (المدة التي تستغرقها الخدمة)" }
          ],
          note: "Service begins either at arrival or when previous customer finishes, whichever is larger.<br>الخدمة تبدأ إما عند الوصول أو عند انتهاء من قبله، أيهما أكبر."
        },
        whenToUse: [
          "To simulate step-by-step queueing systems (like an ATM or a single cashier) to find average wait times.<br>لمحاكاة أنظمة الطوابير خطوة بخطوة (مثل صراف آلي) لمعرفة متوسط أوقات الانتظار."
        ],
        steps: [
          "Compare current Arrival Time with Previous Service End. The larger is the Service Begin.<br>قارن وقت الوصول مع وقت انتهاء السابق. الأكبر هو وقت البداية.",
          "Subtract Arrival Time from Service Begin to find Wait Time.<br>اطرح وقت الوصول من البداية لمعرفة وقت الانتظار.",
          "Add Service Duration to Service Begin to find Service End.<br>اجمع مدة الخدمة مع البداية لمعرفة وقت الانتهاء."
        ],
        example: {
          q: "Cust 1 arrived at 0 (duration 4). Cust 2 arrived at 3 (duration 3). When does Cust 2 leave and how long did they wait?<br>الزبون 1 وصل وقت 0 ومدته 4. الزبون 2 وصل وقت 3 ومدته 3. متى يخرج الزبون 2 وكم انتظر؟",
          sol: "Customer 1:\nBegin = max(0,0) = 0\nEnd = 0 + 4 = 4\n\nCustomer 2:\nBegin = max(3, 4) = 4\nWait = 4 - 3 = 1\nEnd = 4 + 3 = 7\n➔ Cust 2 waited 1 min, leaves at 7."
        },
        quiz: {
          q: "Under FIFO single server, service begins at…",
          qAr: "مع FIFO وخادم واحد يبدأ الخدمة عند…",
          answer: "max(arrival, previous service end)",
          options: ["arrival only always", "max(arrival, previous service end)", "min(arrival, previous end)", "random time"]
        }
      },
      {
        id: "c3_4",
        icon: "👥",
        en: "Multi-Server Queue (FIFO, First Idle)",
        ar: "طابور متعدد الخوادم",
        explain: {
          en: "Customers join one queue and enter the <strong>first available</strong> server. Textbook call-center example: seniority rules (e.g. Able preferred when both idle) change utilization and fairness metrics.",
          ar: "طابور واحد وأول خادم متاح. قواعد أولوية (مثل الخبير عند الخمول) تغيّر الاستخدام والعدالة بين الخوادم."
        },
        quiz: {
          q: "In a c-server parallel queue, a customer at the head starts service when…",
          qAr: "عند c خوادم، الزبون في رأس الطابور يبدأ عندما…",
          answer: "At least one server becomes idle",
          options: ["All servers idle only", "At least one server becomes idle", "Never waits", "Random server always"]
        }
      }
    ]
  },
  {
    id: 4,
    icon: "📦",
    title: "Inventory Simulation",
    titleAr: "محاكاة المخزون",
    badge: "Chapter 4",
    concepts: [
      {
        id: "c4_1",
        icon: "📅",
        en: "(M, N) Periodic Review Policy",
        ar: "سياسة المراجعة الدورية (M, N)",
        explain: {
          en: "<strong>N:</strong> review cycle length (days/months). <strong>M:</strong> order-up-to level (target max inventory). <strong>Qᵢ:</strong> order quantity on review i to refill toward M. Demands are often random; buffer stock avoids shortages; carrying vs ordering costs trade off.",
          ar: "N طول الدورة، M السقف المستهدف للمخزون، كمية الطلب لملء المخزون نحو M. الطلب عشوائي غالباً، مخزون أمان، تكلفة حمل مقابل تكلفة طلب."
        },
        quiz: {
          q: "In the textbook (M,N) notation, M usually means…",
          qAr: "في رمز (M,N) المتغير M يعني غالباً…",
          answer: "Maximum (standard) inventory level targeted",
          options: ["Minimum stock only", "Maximum (standard) inventory level targeted", "Number of suppliers", "Mean demand"]
        }
      },
      {
        id: "c4_2",
        icon: "📉",
        en: "Periodic Review Inventory",
        ar: "محاكاة المخزون الدوري",
        explain: {
          en: "You can't have negative items. If demand exceeds stock, stock drops to 0 and the rest is recorded as missed sales (Shortage). When reviewing, order enough to reach target M PLUS extra to cover the shortage.",
          ar: "لا يمكن امتلاك عناصر بالسالب. إذا تجاوز الطلب المخزون، ينزل للصفر والباقي يُسجل كعجز. عند المراجعة، تطلب كمية للوصول للهدف M زائد كمية لتغطية العجز."
        },
        formula: {
          label: "Inventory Formulas",
          body: "Ending = Beginning - Demand\n(If Ending < 0 ➔ Shortage = |Ending|, Ending = 0)\nOrder Q = M - Ending + Shortage",
          vars: [
            { name: "M", desc: "Maximum target inventory level (الحد الأقصى المستهدف)" },
            { name: "Beginning", desc: "Stock at start of day (المخزون أول اليوم)" },
            { name: "Ending", desc: "Stock at end of day (المخزون آخر اليوم)" },
            { name: "Demand", desc: "Customer requests (الطلب اليومي)" },
            { name: "Shortage", desc: "Unfulfilled demand (العجز)" }
          ],
          note: "Negative inventory becomes Shortage. (المخزون السالب يتحول إلى عجز)."
        },
        whenToUse: [
          "When simulating a shop that checks stock every N days to place an order.<br>عند محاكاة متجر يفحص المخزون كل N أيام لعمل طلبية."
        ],
        steps: [
          "Subtract Demand from Beginning Inventory. If positive, that's Ending Inventory.<br>اطرح الطلب من المخزون الافتتاحي. إن كان موجباً فهو الختامي.",
          "If negative, Ending = 0, and the negative amount is your Shortage.<br>إن كان سالباً، المخزون = صفر، والقيمة هي العجز.",
          "On order day: Q = M - Ending + Shortage.<br>يوم الطلب: الكمية = M - الختامي + العجز."
        ],
        example: {
          q: "M=11. Day 1: Stock=11, Demand=3. Day 2: Demand=5. Day 3: Demand=4. Find Ending stock on Day 3 and order Q.<br>M=11. يوم 1: مخزون 11، طلب 3. يوم 2: طلب 5. يوم 3: طلب 4. احسب المخزون والطلب Q.",
          sol: "Day 1: End = 11 - 3 = 8\nDay 2: End = 8 - 5 = 3\nDay 3: End = 3 - 4 = -1 ➔ End = 0, Shortage = 1\nOrder Q = 11 - 0 + 1 = 12"
        },
        quiz: {
          q: "Main performance measures in inventory simulation often include…",
          qAr: "مقاييس الأداء الشائعة في محاكاة المخزون تشمل…",
          answer: "Total cost or profit; shortages; average ending inventory",
          options: ["Only CPU time", "Total cost or profit; shortages; average ending inventory", "Only queue length", "K-S statistic only"]
        }
      }
    ]
  },
  {
    id: 5,
    icon: "🎰",
    title: "Random Number Generation",
    titleAr: "توليد الأعداد العشوائية",
    badge: "Chapter 5",
    concepts: [
      {
        id: "c5_1",
        icon: "🎲",
        en: "PRNs: Uniformity & Independence",
        ar: "الأعداد الشبه العشوائية: التوحيد والاستقلال",
        explain: {
          en: "True RNGs on deterministic computers are approximated by <strong>pseudorandom</strong> sequences. Desired properties: <strong>uniform</strong> on (0,1) and <strong>independent</strong> successive values. PRNGs must be fast, portable, long period, and reproducible from seed when needed.",
          ar: "الكمبيوتر حتمي فيُولّد تسلسلات شبه عشوائية. مطلوب: تجانس على (0,1) واستقلال تقريبي. يجب أن يكون سريعاً وقابلاً للتكرار من بذرة."
        },
        quiz: {
          q: "Numbers from an algorithmic generator are called…",
          qAr: "أعداد من خوارزمية تُسمى…",
          answer: "Pseudorandom numbers (PRNs)",
          options: ["Truly unpredictable forever", "Pseudorandom numbers (PRNs)", "Prime numbers only", "Chi-square values only"]
        }
      },
      {
        id: "c5_2",
        icon: "⬜",
        en: "Middle-Square Method",
        ar: "طريقة مربع الوسط",
        explain: {
          en: "Square an n-digit seed (pad to 2n digits), take the middle n digits as the next value, repeat. Weaknesses: can reach zero forever, short cycles, sensitivity to n (n should be even for a well-defined middle). Period ≤ 8ⁿ in theory for n-digit generator.",
          ar: "تربيع البذرة بخانات n، أخذ الوسط n خانات كقيمة تالية. مساوئ: الجوء للصفر، دورات قصيرة، n يفضل أن يكون زوجياً."
        },
        quiz: {
          q: "A major weakness of midsquare generators is…",
          qAr: "عيب رئيس لطريقة مربع الوسط…",
          answer: "They can collapse to zero or very short cycles",
          options: ["Infinite period always", "They can collapse to zero or very short cycles", "They require a prime modulus only", "They cannot run on computers"]
        }
      },
      {
        id: "c5_3",
        icon: "🔢",
        en: "Linear Congruential Generator (LCG)",
        ar: "المولد التطابقي الخطي",
        explain: {
          en: "This linear equation creates a chaotic sequence of integers Z by taking the remainder (mod) of division by m. Dividing by m scales them to probabilities between 0 and 1.",
          ar: "هذه المعادلة تصنع سلسلة فوضوية من الأرقام الصحيحة Z بأخذ باقي القسمة mod على m. القسمة على m تحولها لاحتمالات بين 0 و 1."
        },
        formula: {
          label: "LCG Formula",
          body: "Z_i = (a·Z_{i-1} + c) mod m\nU_i = Z_i / m",
          vars: [
            { name: "Z0", desc: "Seed / Initial starting value (البذرة أو البداية)" },
            { name: "a", desc: "Multiplier (المضاعف)" },
            { name: "c", desc: "Increment (مقدار الزيادة)" },
            { name: "m", desc: "Modulus (المقياس)" },
            { name: "U_i", desc: "Final random number between 0 and 1 (الرقم العشوائي)" }
          ],
          note: "To calculate mod: a mod m = a - m * floor(a/m)<br>لحساب الباقي: اقسم، احذف الكسر، اضرب واطرح."
        },
        whenToUse: [
          "To programmatically generate uniform random numbers for simulation.<br>لتوليد أرقام عشوائية منتظمة برمجياً."
        ],
        steps: [
          "Multiply previous Z by 'a', then add 'c'.<br>اضرب Z السابق في a واجمع c.",
          "Divide by 'm' and take the remainder (mod). This is the new Z.<br>اقسم على m وخذ باقي القسمة ليكون Z الجديد.",
          "Divide the new Z by 'm' to get U.<br>اقسم Z الجديد على m لتحصل على U."
        ],
        example: {
          q: "a=5, c=3, m=16, Z0=7. Find Z1 and U1.<br>أوجد Z1 و U1.",
          sol: "Z1 = (5 × 7 + 3) mod 16\nZ1 = 38 mod 16\n38 ÷ 16 = 2 with remainder 6 ➔ Z1 = 6\nU1 = 6 / 16 = 0.375"
        },
        quiz: {
          q: "Z1 = (5×7+3) mod 16 equals…",
          qAr: "Z1 = (5×7+3) mod 16 = ؟",
          answer: "6",
          options: ["38", "22", "6", "16"]
        }
      },
      {
        id: "c5_4",
        icon: "🧪",
        en: "K-S Test (Uniformity)",
        ar: "اختبار K-S للتوحيد",
        explain: {
          en: "It compares the actual distribution of numbers against the perfectly uniform expected distribution. The formula measures the largest gap between them.",
          ar: "يقارن التوزيع الفعلي للأرقام بتوزيع مثالي التوحيد. القانون يقيس أكبر فجوة بينهما. إذا كانت كبيرة، فالأرقام غير منتظمة."
        },
        formula: {
          label: "K-S Statistics",
          body: "D+ = max{ i/N - R_i }\nD- = max{ R_i - (i-1)/N }\nD  = max(D+, D-)",
          vars: [
            { name: "N", desc: "Total count of random numbers (إجمالي الأرقام)" },
            { name: "R_i", desc: "The random number, sorted ascendingly (الرقم العشوائي مرتب تصاعدياً)" },
            { name: "i", desc: "Rank of the number: 1, 2, 3... (ترتيب الرقم)" }
          ],
          note: "If D ≤ D_alpha ➔ Fail to Reject ➔ Uniform (مقبولة)."
        },
        whenToUse: [
          "To verify if a SMALL set of generated numbers are truly uniform.<br>للتحقق مما إذا كانت مجموعة صغيرة من الأرقام منتظمة."
        ],
        steps: [
          "CRITICAL: Sort the numbers R_i from smallest to largest.<br>هام جداً: رتب الأرقام من الأصغر للأكبر.",
          "For each, calculate: i/N - R_i (for D+) and R_i - (i-1)/N (for D-).<br>لكل رقم احسب قوانين D+ و D-.",
          "Pick the absolute biggest number out of all D+ and D- values. This is D.<br>خذ أكبر رقم من كل النواتج وهو D."
        ],
        example: {
          q: "N=5, sorted: 0.05, 0.14... For the 2nd number (0.14), find D+ and D-.<br>للرقم الثاني 0.14، احسب D+ و D-.",
          sol: "i = 2, N = 5 ➔ i/N = 0.4, (i-1)/N = 0.2\nD+ = 0.4 - 0.14 = 0.26\nD- = 0.14 - 0.2 = -0.06 ➔ Use 0\nResult: D+ for this number is 0.26"
        },
        quiz: {
          q: "If D < D_alpha in K-S test, we typically…",
          qAr: "إذا D < D_alpha في اختبار K-S فعادةً…",
          answer: "Fail to reject H0 (numbers are uniform)",
          options: ["Reject H0", "Fail to reject H0 (numbers are uniform)", "Prove perfect randomness", "Stop all simulations"]
        }
      },
      {
        id: "c5_5",
        icon: "📊",
        en: "Chi-Square Test",
        ar: "اختبار كاي تربيع",
        explain: {
          en: "By splitting the range into intervals, we EXPECT an equal number of values in each (E_i). We square the difference between Observed and Expected, then divide by Expected to standardize.",
          ar: "بتقسيم المدى لفترات، نتوقع عدداً متساوياً في كل فترة (E_i). نُربع الفرق بين المشاهد والمتوقع ثم نقسم على المتوقع للتوحيد."
        },
        formula: {
          label: "Chi-Square Statistic",
          body: "χ² = Σ [ (O_i - E_i)² / E_i ]\nE_i = N / k",
          vars: [
            { name: "N", desc: "Total numbers (إجمالي الأرقام)" },
            { name: "k", desc: "Number of intervals (عدد الفترات)" },
            { name: "O_i", desc: "Observed frequency (التكرار المشاهد الفعلي)" },
            { name: "E_i", desc: "Expected frequency (التكرار المتوقع)" }
          ],
          note: "If χ² ≤ table value ➔ Fail to Reject ➔ Uniform (مقبولة)."
        },
        whenToUse: [
          "To test uniformity for a LARGE dataset (usually N ≥ 100).<br>لاختبار التوحيد لمجموعة بيانات كبيرة جداً."
        ],
        steps: [
          "Calculate Expected: E_i = N / k.<br>احسب المتوقع E_i.",
          "Count how many numbers actually fall into each interval (O_i).<br>عُد الأرقام في كل فترة لإيجاد O_i.",
          "Calculate formula for each, sum them up, compare with table.<br>احسب القانون لكل فترة واجمع النواتج وقارن بالجدول."
        ],
        example: {
          q: "N=100, k=10. One interval has 8 numbers. Find χ² for this interval.<br>إحدى الفترات بها 8 أرقام، احسب قيمة χ² لها.",
          sol: "E_i = 100 / 10 = 10\nO_i = 8\nFormula = (8 - 10)² / 10 = (-2)² / 10 = 4 / 10 = 0.4"
        },
        quiz: {
          q: "Under uniform null with k equal bins, expected count per bin is…",
          qAr: "في اختبار كاي تربيع، ما قيمة E_i المتوقعة؟",
          answer: "N / k",
          options: ["k / N", "N / k", "N × k", "sqrt(N)"]
        }
      },
      {
        id: "c5_6",
        icon: "🔗",
        en: "Autocorrelation Test",
        ar: "اختبار الارتباط الذاتي",
        explain: {
          en: "Tests if numbers separated by a gap (Lag) are correlated. The '-0.25' centers it around zero because independent uniform numbers have an expected product of 0.25.",
          ar: "يختبر ما إذا كانت الأرقام التي تفصلها فجوة مرتبطة. الـ '-0.25' تجعله متمركزاً حول الصفر لأن الأرقام المستقلة ناتج ضربها 0.25."
        },
        formula: {
          label: "Autocorrelation",
          body: "M = floor((N - i - ℓ) / ℓ)\nρ̂ = (1/(M+1))·Σ[R_{i+kℓ}·R_{i+(k+1)ℓ}] - 0.25",
          vars: [
            { name: "N", desc: "Total numbers (العدد الكلي)" },
            { name: "i", desc: "Starting index (نقطة البداية)" },
            { name: "ℓ (Lag)", desc: "Gap between checked numbers (الفجوة بين الأرقام)" },
            { name: "M", desc: "Number of pairs we can form (عدد الأزواج الممكن تكوينها)" }
          ],
          note: "Check Z0 value. If between -1.96 and 1.96 ➔ Independent.<br>إذا كانت Z0 بين -1.96 و 1.96 فالأرقام مستقلة."
        },
        whenToUse: [
          "To test the Independence of numbers (checking if one predicts the next).<br>لاختبار استقلالية الأرقام وتأثرها ببعضها."
        ],
        steps: [
          "Calculate M and floor it (drop decimals).<br>احسب M واحذف الفواصل العشري.",
          "Start at i, skip ℓ steps, multiply them. Repeat M+1 times.<br>حدد الأزواج وتخطى مقدار الفجوة واضربهم.",
          "Sum the products, divide by M+1, subtract 0.25.<br>اجمع نواتج الضرب واقسم واطرح 0.25."
        ],
        example: {
          q: "N=30, i=3, ℓ=5. Find M.<br>احسب M.",
          sol: "M = floor( (30 - 3 - 5) / 5 )\nM = floor( 22 / 5 ) = floor( 4.4 ) = 4"
        },
        quiz: {
          q: "At α=0.05 two-sided, common normal critical value is…",
          qAr: "في اختبار الارتباط الذاتي عند α=0.05، القيمة الحرجة = ؟",
          answer: "±1.96",
          options: ["±1.645", "±1.96", "±3.0", "0"]
        }
      }
    ]
  },
  {
    id: 6,
    icon: "📉",
    title: "Input Modeling",
    titleAr: "نمذجة المدخلات",
    badge: "Chapter 6",
    concepts: [
      {
        id: "c6_1",
        icon: "🗃️",
        en: "Data Collection & Distribution Choice",
        ar: "جمع البيانات واختيار التوزيع",
        explain: {
          en: "Each randomness source should map to a <strong>probability distribution</strong>. Prefer a <strong>standard theoretical</strong> distribution when it fits; otherwise use an empirical (data-driven) CDF. Poor data collection or wrong inputs invalidate even a structurally correct model.",
          ar: "كل مصدر عشوائية يمثل بتوزيع احتمال. يفضّل توزيع نظري قياسي إن ملاءمته جيدة؛ وإلا توزيع تجريبي من البيانات. بيانات رديئة تبطل النتائج."
        },
        quiz: {
          q: "Why prefer a standard theoretical input distribution when it fits?",
          qAr: "لماذا يُفضّل توزيع نظري قياسي عند الملاءمة؟",
          answer: "Smoother extrapolation & fewer parameters than raw sampling noise",
          options: ["It removes need for RNG", "Smoother extrapolation & fewer parameters than raw sampling noise", "It guarantees validation", "It eliminates all variance"]
        }
      },
      {
        id: "c6_2",
        icon: "📚",
        en: "Useful Families (Overview)",
        ar: "عائلات توزيعات مفيدة",
        explain: {
          en: "Textbook overview: <strong>Uniform</strong> (RNG), <strong>Exponential</strong> (interarrivals / service in simple models), <strong>Poisson</strong> (counts), <strong>Normal</strong> (sums/measurement error), <strong>Gamma/Erlang</strong> (sums of exponentials), <strong>Lognormal</strong> (skew positive data), <strong>Beta</strong> on (0,1) for proportions, <strong>Binomial/Geometric</strong> for discrete trials.",
          ar: "نظرة عامة: موحد، أسي، بواسون، طبيعي، كاما، لوغاريتمي طبيعي، بيتا، ثنائي/هندسي."
        },
        quiz: {
          q: "Exponential interarrival times often correspond to…",
          qAr: "أزمنة وصول أسية غالباً تتوافق مع…",
          answer: "Poisson arrivals (rate λ)",
          options: ["Uniform counts", "Poisson arrivals (rate λ)", "Normal counts always", "Constant arrivals only"]
        }
      },
      {
        id: "c6_3",
        icon: "📊",
        en: "Histograms & Bin Width",
        ar: "المدرج التكراري وعرض الفترة",
        explain: {
          en: "Split data range into bins [bⱼ₋₁,bⱼ) of width Δb. Rules-of-thumb exist but the text recommends trying several Δb and picking the smallest width that still yields a <strong>smooth</strong> readable histogram.",
          ar: "تقسيم المدى إلى فترات بعرض Δb. القواعد الجاهزة محدودة الفائدة؛ جرّب عدة أعراض واختر أدق عرض يعطي مدرجاً سلساً مقروءاً."
        },
        quiz: {
          q: "Histogram shape depends on…",
          qAr: "شكل المدرج يعتمد على…",
          answer: "Bin width Δb and cutpoints (and sample size)",
          options: ["Only the mean", "Bin width Δb and cutpoints (and sample size)", "Only RNG seed", "Only median"]
        }
      },
      {
        id: "c6_4",
        icon: "📈",
        en: "Q–Q Plots for Distribution Fit",
        ar: "رسم كوانتايل–كوانتايل",
        explain: {
          en: "Plot ordered data quantiles vs theoretical quantiles of a candidate distribution. Approximately <strong>straight line</strong> suggests good fit; systematic curvature suggests wrong family or parameters.",
          ar: "رسم كوانتايلات البيانات مقابل كوانتايلات التوزيع المفترض. خط تقريبي يدل على ملاءمة؛ انحناء منهجي يدل على خطأ العائلة أو المعاملات."
        },
        quiz: {
          q: "In a good q-q plot for the correct distribution, points should lie…",
          qAr: "في q-q جيد مع التوزيع الصحيح النقاط…",
          answer: "Roughly on a straight line",
          options: ["On a circle", "Roughly on a straight line", "At a single point", "Randomly with no pattern"]
        }
      },
      {
        id: "c6_5",
        icon: "📦",
        en: "Boxplot & Outliers",
        ar: "المخطط الصندوقي والقيم الشاذة",
        explain: {
          en: "The IQR holds the middle 50% of your data (the core). The 1.5×IQR acts as a buffer zone. Any number outside this buffer is abnormally high or low (an outlier).",
          ar: "المدى IQR يحتوي على 50% من بياناتك (الأساس). 1.5×IQR تمثل منطقة عازلة. أي رقم خارجها يعتبر كبيراً أو صغيراً بشكل غير طبيعي (شاذ)."
        },
        formula: {
          label: "Outlier Detection",
          body: "IQR = Q3 - Q1\nLower fence = Q1 - 1.5 × IQR\nUpper fence = Q3 + 1.5 × IQR",
          vars: [
            { name: "Q1", desc: "First Quartile (الربع الأول 25%)" },
            { name: "Q3", desc: "Third Quartile (الربع الثالث 75%)" },
            { name: "IQR", desc: "Interquartile Range (المدى الربيعي)" }
          ],
          note: "Any number smaller than Lower or larger than Upper is an Outlier.<br>أي رقم أصغر من الأدنى أو أكبر من الأعلى يعتبر قيمة شاذة."
        },
        whenToUse: [
          "When cleaning data before building a simulation model.<br>في نمذجة المدخلات، لتنظيف البيانات من القيم الشاذة."
        ],
        steps: [
          "Sort data to find Q1 and Q3.<br>رتب البيانات لإيجاد Q1 و Q3.",
          "Subtract Q1 from Q3 to find IQR.<br>اطرح Q1 من Q3 لإيجاد المدى IQR.",
          "Calculate Fences. Anything outside is an outlier.<br>احسب الأسوار العليا والدنيا، أي رقم خارجها يعتبر شاذاً."
        ],
        example: {
          q: "Q1=2, Q3=9. Is the number 30 an outlier?<br>هل الرقم 30 قيمة شاذة؟",
          sol: "IQR = 9 - 2 = 7\nUpper fence = 9 + 1.5(7) = 9 + 10.5 = 19.5\nSince 30 > 19.5, it is an Outlier (قيمة شاذة)."
        },
        quiz: {
          q: "If Q1=2, Q3=9, IQR=7, the upper fence = ?",
          qAr: "إذا Q1=2، Q3=9، IQR=7، ما الحد الأعلى؟",
          answer: "19.5",
          options: ["14", "16", "19.5", "21"]
        }
      }
    ]
  }
];
