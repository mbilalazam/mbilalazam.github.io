// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "Journal papers, internal technical notes, and collaboration publications.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "Research code, analysis tooling and machine-learning projects from my two GitHub accounts.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, current work, skills, funding and outreach.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses, labs and short schools I have taught.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "dropdown-blogs",
              title: "Blogs",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/urdu/blogs/";
              },
            },{id: "dropdown-poetry",
              title: "Poetry",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/urdu/poetry/";
              },
            },{id: "post-how-machines-learn-to-rebuild-particle-showers",
        
          title: "How Machines Learn to Rebuild Particle Showers",
        
        description: "An intuitive explainer on how AI models evaluate reconstruction quality — using ARI, Purity, and Efficiency.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ai-reconstructs-particle-showers/";
          
        },
      },{id: "post-dark-matter-evidence-classification-and-candidates",
        
          title: "Dark Matter: Evidence, Classification and Candidates",
        
        description: "Understanding the invisible mass of the universe — its evidence, classification, and candidates from baryonic MACHOs to supersymmetric WIMPs.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/dark-matter-evolution-history-of-universe/";
          
        },
      },{id: "post-evolution-history-of-universe-from-10-seconds-to-10-billion-years",
        
          title: "Evolution History of Universe: From 10 Seconds to 10 Billion Years",
        
        description: "From the photon epoch to the formation of galaxies — tracing how the universe evolved from seconds to billions of years.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/evolution-history-of-universe-10-seconds-to-10-billion-years/";
          
        },
      },{id: "post-evolution-history-of-universe-a-story-from-zero-to-ten-seconds",
        
          title: "Evolution History of Universe: A Story from Zero to Ten Seconds",
        
        description: "From the Planck era to the lepton epoch — how our universe evolved in its first ten seconds.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/evolution-history-of-universe-zero-to-ten-seconds/";
          
        },
      },{id: "post-causal-metric-hypothesis-i",
        
          title: "Causal Metric Hypothesis–I",
        
        description: "Exploring the causal metric hypothesis, its philosophical roots, and its role in defining the discrete structure of spacetime within causal set theory.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/causal-metric-hypothesis-I/";
          
        },
      },{id: "post-a-picture-and-an-equation",
        
          title: "A Picture and an Equation",
        
        description: "Exploring the connection between equations and diagrams — from Feynman’s visualization to causal structures in discrete spacetime.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/a-picture-and-an-equation/";
          
        },
      },{id: "post-why-do-we-need-quantum-gravity",
        
          title: "Why do we need “Quantum Gravity”?",
        
        description: "Why gravity resists quantization — the motivations for a quantum theory of gravity, its cut-off scales, and the main approaches including causal sets.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/why-do-we-need-quantum-gravity/";
          
        },
      },{id: "post-riazuddin-the-self-effacing-quintessential-physicist-of-pakistan",
        
          title: "Riazuddin: The Self-Effacing Quintessential Physicist of Pakistan",
        
        description: "Tribute article on Professor Riazuddin — one of Pakistan’s greatest theoretical physicists and a close collaborator of Abdus Salam.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2019/riazuddin/";
          
        },
      },{id: "news-new-dune-internal-note-ndlar-2-2-proton-sample-distributions-dune-doc-37081",
          title: 'New DUNE internal note: NDLAr-2×2 Proton Sample Distributions (DUNE-doc-37081).',
          description: "",
          section: "News",},{id: "news-dune-paper-on-the-arxiv-operation-and-performance-of-the-protodune-dual-phase-liquid-argon-tpc",
          title: 'DUNE paper on the arXiv: Operation and performance of the ProtoDUNE Dual Phase...',
          description: "",
          section: "News",},{id: "news-taught-a-five-lecture-course-an-introduction-to-machine-learning-for-physicists-at-the-6th-riazuddin-memorial-school-on-physics-in-faisalabad-notes-slides-and-notebooks-are-online",
          title: 'Taught a five-lecture course, An Introduction to Machine Learning for Physicists, at the...',
          description: "",
          section: "News",},{id: "news-new-dune-internal-note-hadronic-secondary-interaction-systematics-for-the-nd-lar-demonstrator-2-2-with-geant4reweight-dune-doc-38191",
          title: 'New DUNE internal note: Hadronic Secondary-Interaction Systematics for the ND-LAr Demonstrator (2×2) with...',
          description: "",
          section: "News",},{id: "news-dune-paper-on-the-arxiv-event-reconstruction-of-low-energy-neutrino-interactions-in-dune-s-far-detectors",
          title: 'DUNE paper on the arXiv: Event reconstruction of low-energy neutrino interactions in DUNE’s...',
          description: "",
          section: "News",},{id: "news-gradient-diagnostics-from-my-grappa-shower-work-with-prof-dr-zelimir-djurcic-at-argonne-are-now-part-of-spine-merged-in-dec-2026-with-me-as-co-author",
          title: 'Gradient diagnostics from my GrapPA shower work with Prof. Dr. Zelimir Djurcic at...',
          description: "",
          section: "News",},{id: "projects-when-spacetime-becomes-countable-causal-sets-and-the-fluctuating-lambda",
          title: 'When Spacetime Becomes Countable: Causal Sets and the Fluctuating Lambda',
          description: "A model in which spacetime is discrete and the cosmological constant fluctuates rather than staying fixed.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/causal-sets-fluctuating-lambda/";
            },},{id: "projects-how-the-universe-learned-to-expand-the-story-of-the-friedmann-equations",
          title: 'How the Universe Learned to Expand: The Story of the Friedmann Equations',
          description: "What happens when Einstein’s field equations are applied to a universe filled evenly with matter.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/friedmann-equations/";
            },},{id: "projects-when-quantum-became-geometry-the-hidden-shape-of-hilbert-space",
          title: 'When Quantum Became Geometry: The Hidden Shape of Hilbert Space',
          description: "Quantum states live on a curved space, and Schrödinger’s equation describes motion across it.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/geometry-of-quantum-mechanics/";
            },},{id: "projects-an-introduction-to-machine-learning-for-physicists",
          title: 'An Introduction to Machine Learning for Physicists',
          description: "A five-lecture short course taught at the 6th Dr. Riaz ud Din Memorial School on Physics, University of Agriculture Faisalabad, August 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/machine-learning-for-physicists/";
            },},{id: "projects-the-strange-symmetry-of-majorana-fermions",
          title: 'The Strange Symmetry of Majorana Fermions',
          description: "How topology and superconductivity combine in the search for particles that are their own antiparticles.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/majorana-fermions/";
            },},{id: "projects-synchronizing-camera-motion-across-plotly-3d-scenes",
          title: 'Synchronizing Camera Motion Across Plotly 3D Scenes',
          description: "Fifty lines of JavaScript that keep several Plotly 3D scenes pointing the same way, with a liquid-argon event display as the worked example.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/plotly-camera-sync/";
            },},{id: "projects-gradient-diagnostics-for-grappa-training-in-spine",
          title: 'Gradient Diagnostics for GrapPA Training in SPINE',
          description: "Gradient norms that keep the same names whether GrapPA trains on its own or inside the full chain, so the two runs can be compared.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/spine-gradient-tracking/";
            },},{id: "projects-how-big-is-everything-the-geometry-and-volume-of-a-closed-universe",
          title: 'How Big Is Everything? The Geometry and Volume of a Closed Universe',
          description: "How large a universe that curves back on itself can be, and what its volume implies about dark energy.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/volume-of-a-closed-universe/";
            },},{id: "urdu_poetry-اونچا-ہے-مرا-سر-کہ-میں-مقتل-میں-کھڑا-ہوں",
          title: 'اونچا ہے مرا سر کہ میں مقتل میں کھڑا ہوں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ooncha-hai-mera-sar/";
            },},{id: "urdu_poetry-واقعہ-ہے-کہ-مر-گیا-ہوں-میں",
          title: 'واقعہ ہے کہ مر گیا ہوں میں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/waqia-hai-ke-mar-gaya-hoon/";
            },},{id: "urdu_poetry-جان-تیری-جہان-تیرا-ہے",
          title: 'جان تیری، جہان تیرا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jaan-teri-jahaan-tera/";
            },},{id: "urdu_poetry-ایک-جگنو-ہے-کہ-منزل-کے-حوالے-مانگے",
          title: 'ایک جگنو ہے کہ منزل کے حوالے مانگے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/aik-jugnu-hai/";
            },},{id: "urdu_poetry-دل-بھٹکتا-ہی-رہا-خوابوں-میں-کیا-جانے-کہاں",
          title: 'دل بھٹکتا ہی رہا خوابوں میں کیا جانے کہاں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/dil-bhatakta-hi-raha-khwabon-mein/";
            },},{id: "urdu_poetry-یوں-تو-وہ-ساتھ-ساتھ-ہے-میرے",
          title: 'یوں تو وہ ساتھ ساتھ ہے میرے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/yoon-to-wo-saath-saath-hai-mere/";
            },},{id: "urdu_poetry-جیسے-بکھرے-ہوئے-گیسو",
          title: 'جیسے بکھرے ہوئے گیسو',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/jaise-bikhre-hue-gesu/";
            },},{id: "urdu_poetry-جن-کے-انداز-تھے-ساون-کی-گھٹاؤں-والے",
          title: 'جن کے انداز تھے ساون کی گھٹاؤں والے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jin-ke-andaz-the/";
            },},{id: "urdu_poetry-آؤ-روٹھے-ہوئے-لوگوں-کو-منائیں-ہم-بھی",
          title: 'آؤ روٹھے ہوئے لوگوں کو منائیں ہم بھی',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/aao-roothe-hue-logon/";
            },},{id: "urdu_poetry-عذاب-آشنا-چہرہ-لیے-جو-پھرتا-ہے",
          title: 'عذاب آشنا چہرہ لیے جو پھرتا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/azab-ashna-chehra-liye-jo-phirta-hai/";
            },},{id: "urdu_poetry-کچھ-ایسی-اب-کے-چلی-شہر-میں-ہواے-ہجر",
          title: 'کچھ ایسی اب کے چلی شہر میں ہواے ہجر',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/kuch-aisi-ab-ke-chali/";
            },},{id: "urdu_poetry-آگ-ہے-سلسلہ-محبت-کا",
          title: 'آگ ہے سلسلہ محبت کا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/aag-hai-silsila/";
            },},{id: "urdu_poetry-چنچل-متوالی-راتوں-میں-مَیں-یاد-آؤں-گا",
          title: 'چنچل متوالی راتوں میں، مَیں یاد آؤں گا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/chanchal-matwali-raaton/";
            },},{id: "urdu_poetry-دیوانہ-ہوں-پتھر-سے-وفا-مانگ-رہا-ہوں",
          title: 'دیوانہ ہوں، پتھر سے وفا مانگ رہا ہوں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/deewana-hoon-pathar-se/";
            },},{id: "urdu_poetry-اِن-جاگتی-آنکھوں-نے-دیکھا-اک-خواب-سنہرے-موسم-کا",
          title: 'اِن جاگتی آنکھوں نے دیکھا، اک خواب سنہرے موسم کا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/in-jaagti-aankhon-ne-dekha/";
            },},{id: "urdu_poetry-اِس-بار-سمندر-کا-کنارہ-بھی-نہیں-تھا",
          title: 'اِس بار سمندر کا کنارہ بھی نہیں تھا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/is-baar-samandar/";
            },},{id: "urdu_poetry-کبھی-زندگی-سے-ملا-چاہتا-ہوں",
          title: 'کبھی زندگی سے ملا چاہتا ہوں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/kabhi-zindagi-se-mila/";
            },},{id: "urdu_poetry-کون-جانے-تری-جدائی-میں",
          title: 'کون جانے تری جدائی میں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/kaun-jaane-teri-judai-mein/";
            },},{id: "urdu_poetry-میری-وحشت-کا-سبب-پوچھو-گے",
          title: 'میری وحشت کا سبب پوچھو گے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/meri-wahshat-ka-sabab/";
            },},{id: "urdu_poetry-سوکھا-ہوا-جنگل-ہوں-مجھے-آگ-لگا-دو",
          title: 'سوکھا ہوا جنگل ہوں، مجھے آگ لگا دو',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/sookha-hua-jangal-hoon/";
            },},{id: "urdu_poetry-مجھے-بخش-دے-مری-لاج-رکھ-مجھے-ایسا-کوئی-کمال-دے",
          title: 'مجھے بخش دے، مری لاج رکھ، مجھے ایسا کوئی کمال دے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/hamd/mujhe-bakhsh-de-meri-laaj-rakh/";
            },},{id: "urdu_poetry-پھر-دل-میں-سلگ-اٹھی-زنجیر-کی-خواہش",
          title: 'پھر دل میں سلگ اٹھی زنجیر کی خواہش',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/phir-dil-mein-sulag-uthi/";
            },},{id: "urdu_poetry-خالق-تری-ﷺ-تعریف-میں-خود-محوِ-ثنا-ہے",
          title: 'خالق تری (ﷺ) تعریف میں خود محوِ ثنا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/khaliq-teri-tareef-mein-khud-mahw-e-sana-hai/";
            },},{id: "urdu_poetry-تا-ابد-چمکیں-گے-یہ-نور-کے-ہالے-تیرے-ﷺ",
          title: 'تا ابد چمکیں گے یہ نور کے ہالے تیرے (ﷺ)',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/ta-abad-chamkein-ge-ye-noor-ke-haale-tere/";
            },},{id: "urdu_poetry-دل-گرفتہ-ہی-سہی-بزم-سجا-لی-جائے",
          title: 'دل گرفتہ ہی سہی، بزم سجا لی جائے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/dil-girifta-hi-sahi-bazm-saja-li-jaye/";
            },},{id: "urdu_poetry-اِس-دل-کی-بند-کتابوں-میں-کوئی-شخص-تمھارے-بعد-نہیں",
          title: 'اِس دل کی بند کتابوں میں، کوئی شخص تمھارے بعد نہیں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/is-dil-ki-band-kitabon/";
            },},{id: "urdu_poetry-میں-نے-بھی-سوچ-لیا-تھا-نہیں-ملنا-اُس-سے",
          title: 'میں نے بھی سوچ لیا تھا، نہیں ملنا اُس سے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/main-ne-bhi-soch-liya-tha/";
            },},{id: "urdu_poetry-پھولوں-کو-مسل-ڈالو",
          title: 'پھولوں کو مسل ڈالو',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/phoolon-ko-masal-dalo/";
            },},{id: "urdu_poetry-عنوان-ہو-تم-جاناں",
          title: 'عنوان ہو تم جاناں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/unwan-ho-tum-janan/";
            },},{id: "urdu_poetry-فردیات-متفرق-و-نا-مکمل-اشعار",
          title: 'فردیات/متفرق و نا مکمل اشعار',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/faradiyat-mutafarriq-ashaar/";
            },},{id: "urdu_poetry-میری-یاد-ہو-گی-نثری-نظم",
          title: 'میری یاد ہو گی (نثری نظم)',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/meri-yaad-ho-gi/";
            },},{id: "urdu_poetry-ہو-جائے-کسی-طور-جو-تکمیلِ-تمنا",
          title: 'ہو جائے کسی طور جو تکمیلِ تمنا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/takmeel-e-tamanna/";
            },},{id: "urdu_poetry-ہم-ترے-خوابوں-کو-تعبیر-جدا-بخشیں-گے",
          title: 'ہم ترے خوابوں کو تعبیر جدا بخشیں گے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/hum-tere-khwabon-ko-tabeer-juda-bakhshein-ge/";
            },},{id: "urdu_poetry-بیقراری-سی-بیقراری-ہے",
          title: 'بیقراری سی بیقراری ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/beqarari-si-beqarari-hai/";
            },},{id: "urdu_poetry-یوں-ہی-سہی",
          title: 'یوں ہی سہی',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/yoon-hi-sahi/";
            },},{id: "urdu_poetry-ضدی-بلا-کا-تھا-وہ-شکایت-اُسے-بھی-تھی",
          title: 'ضدی بلا کا تھا وہ، شکایت اُسے بھی تھی',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ziddi-bala-ka-tha-wo/";
            },},{id: "urdu_poetry-جو-ترے-آستاں-سے-اٹھتا-ہے",
          title: 'جو ترے آستاں سے اٹھتا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jo-tere-aastan-se-uthta-hai/";
            },},{id: "urdu_poetry-جاں-گسل-مہر-بہ-لب-ٹھہری-ہے",
          title: 'جاں گسل، مہر بہ لب ٹھہری ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jaan-gusal-mehr/";
            },},{id: "urdu_poetry-تیری-خوشبو-کو-بھی-زنجیر-نہیں-کر-سکتا",
          title: 'تیری خوشبو کو بھی زنجیر نہیں کر سکتا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/teri-khushboo-ko/";
            },},{id: "urdu_poetry-وقتِ-رخصت-تھی-گھٹن-دل-میں-نمی-آنکھوں-میں",
          title: 'وقتِ رخصت تھی گھٹن دل میں، نمی آنکھوں میں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/waqt-e-rukhsat-thi-ghutan-dil-mein/";
            },},{id: "urdu_poetry-نور-کا-ہالہ-مرے-دھیان-میں-اترا-اکثر",
          title: 'نور کا ہالہ مرے دھیان میں اترا اکثر',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/noor-ka-hala-mere-dhyan-mein-utra/";
            },},{id: "urdu_poetry-عشق-گرداب-کی-صورت-ہے-سہارے-واجب",
          title: 'عشق گرداب کی صورت ہے سہارے، واجب',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ishq-girdab-ki-surat/";
            },},{id: "urdu_poetry-نے-دوست-ملے-ہم-کو-نہ-اغیار-مکمل",
          title: 'نے دوست ملے ہم کو، نہ اغیار مکمل',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ne-dost-mile-humko-na-aghyar-mukammal/";
            },},{id: "urdu_poetry-ہے-ترا-ہجر-مسلسل-مری-وحشت-کے-لیے",
          title: 'ہے ترا ہجر مسلسل مری وحشت کے لیے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/hai-tera-hijr-musalsal/";
            },},{id: "urdu_poetry-کل-شب-سنا-ہواؤں-کے-تیور-بدل-گئے",
          title: 'کل شب سنا ہواؤں کے تیور بدل گئے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/kal-shab-suna-hawaon-ke-tewar/";
            },},{id: "urdu_poetry-جب-بھی-چاہا-انہیں-لے-جائے-گا",
          title: 'جب بھی چاہا، انہیں لے جائے گا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jab-bhi-chaha-unhein-le-jayega/";
            },},{id: "urdu_poetry-پھر-شوقِ-محبت-نے-کہیں-کا-نہیں-چھوڑا",
          title: 'پھر شوقِ محبت نے کہیں کا نہیں چھوڑا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/phir-shauq-e-mohabbat/";
            },},{id: "urdu_poetry-جب-عمر-بھر-نہ-آئیں-نبھانی-محبتیں",
          title: 'جب عمر بھر نہ آئیں نبھانی محبتیں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jab-umr-bhar-na-aayein/";
            },},{id: "urdu_poetry-روز-ملنے-سے-تجھے-دل-کو-سکوں-ملتا-ہے",
          title: 'روز ملنے سے تجھے، دل کو سکوں ملتا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/roz-milne-se-tujhe/";
            },},{id: "urdu_poetry-جو-سر-سناں-پہ-سجے-وہ-جھکاؤ-چاہتے-ہیں",
          title: 'جو سر سناں پہ سجے، وہ جھکاؤ چاہتے ہیں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jo-sar-sinan-pe-saje/";
            },},{id: "urdu_poetry-موت-جب-ہاتھ-مَلا-کرتی-ہے",
          title: 'موت جب ہاتھ مَلا کرتی ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/maut-jab-haath-mala-karti-hai/";
            },},{id: "urdu_poetry-اُس-کے-ہاتھوں-میں-بھی-تیشہ-نہ-رہا-میرے-بعد",
          title: 'اُس کے ہاتھوں میں بھی تیشہ نہ رہا میرے بعد',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/us-ke-haathon-mein/";
            },},{id: "urdu_poetry-وہ-جس-کی-آنکھیں-روشن-تھیں-وہ-جس-کا-چہرہ-سندر-تھا",
          title: 'وہ جس کی آنکھیں روشن تھیں، وہ جس کا چہرہ سندر تھا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/wo-jis-ki-aankhen-roshan-theen/";
            },},{id: "urdu_poetry-یزیدِ-وقت-نے-جب-بھی-فجورِ-عام-کیا",
          title: 'یزیدِ وقت نے جب بھی فجورِ عام کیا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/yazeed-e-waqt-ne-jab-bhi/";
            },},{id: "urdu_poetry-شامِ-وحشت-سے-کہو-دے-مجھے-لمحوں-کا-حساب",
          title: 'شامِ وحشت سے کہو، دے مجھے لمحوں کا حساب',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/shaam-e-wahshat-se-kaho/";
            },},{id: "urdu_poetry-یہ-دھوپ-چھاؤں-سی-گردش-جو-روزگار-میں-ہے",
          title: 'یہ دھوپ چھاؤں سی گردش جو روزگار میں ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ye-dhoop-chhaon-si-gardish/";
            },},{id: "urdu_poetry-ڈر-لگتا-ہے",
          title: 'ڈر لگتا ہے۔۔۔',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/dar-lagta-hai/";
            },},{id: "urdu_poetry-ظلمت-کدے-کے-سارے-خداؤں-کے-فیصلے",
          title: 'ظلمت کدے کے سارے خداؤں کے فیصلے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/zulmat-kade-ke-saare/";
            },},{id: "urdu_poetry-شبِ-ظلمت-کو-نئی-راہ-دکھاتے-ہوئے-آئے",
          title: 'شبِ ظلمت کو نئی راہ دکھاتے ہوئے آئے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/shab-e-zulmat-ko-nayi-raah/";
            },},{id: "urdu_poetry-دیکھنے-سے-ڈرتا-ہوں",
          title: 'دیکھنے سے ڈرتا ہوں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/dekhne-se-darta-hoon/";
            },},{id: "urdu_poetry-وقتِ-موہوم-سے-معلوم-نیا-کیا-کرنا",
          title: 'وقتِ موہوم سے معلوم نیا کیا کرنا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/waqt-e-mauhoom-se-maloom-naya-kya-karna/";
            },},{id: "urdu_poetry-عمر-بھر-ہاتھ-نہ-امروز-نہ-فردا-آیا",
          title: 'عمر بھر ہاتھ نہ امروز نہ فردا آیا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/umr-bhar-haath-na-aaya/";
            },},{id: "urdu_poetry-ایک-دنیا-ہے-مرے-درپئے-آزار-جدا",
          title: 'ایک دنیا ہے مرے درپئے آزار جدا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/aik-dunya/";
            },},{id: "urdu_poetry-چاند-نکلا-شبِ-رفتہ-نہ-ستارے-نکلے",
          title: 'چاند نکلا شبِ رفتہ، نہ ستارے نکلے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/chaand-nikla-shab-e-rafta/";
            },},{id: "urdu_poetry-آج-موسم-بھی-عجب-موسم-ہے",
          title: 'آج موسم بھی عجب موسم ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/aaj-mausam/";
            },},{id: "urdu_poetry-میں-ہمہ-وقت-رہا-گم-شدہ-اپنے-جنوں-میں",
          title: 'میں ہمہ وقت رہا گم شدہ اپنے جنوں میں',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/main-hama-waqt-raha-gum-shuda/";
            },},{id: "urdu_poetry-پھر-شام-ہوئی-اور-ڈرانے-مجھے-آئے",
          title: 'پھر شام ہوئی اور ڈرانے مجھے آئے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/phir-shaam-hui/";
            },},{id: "urdu_poetry-ہست-اور-نیست-کی-دنیا-کا-نشاں-تجھ-ﷺ-سے-ہے",
          title: 'ہست اور نیست کی دنیا کا نشاں تجھ (ﷺ) سے ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/hast-aur-neest-ki-dunya-ka-nishan-tujh-se-hai/";
            },},{id: "urdu_poetry-متفرق-نعتیہ-اشعار",
          title: 'متفرق نعتیہ اشعار',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/mutafarriq-naatiya-ashaar/";
            },},{id: "urdu_poetry-قریۂ-نور-نگاہوں-میں-بسا-کر-آئے",
          title: 'قریۂ نور نگاہوں میں بسا کر آئے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/qarya-e-noor-nigahon-mein-basa-kar-aaye/";
            },},{id: "urdu_poetry-عرصۂ-خواب-کے-پردے-میں-چھپا-لگتا-ہے",
          title: 'عرصۂ خواب کے پردے میں چھپا لگتا ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/arsa-e-khwab-ke-parde/";
            },},{id: "urdu_poetry-مجھ-کو-امکان-کی-سرحد-سے-پرے-جانا-تھا",
          title: 'مجھ کو امکان کی سرحد سے پرے جانا تھا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/mujh-ko-imkan-ki-sarhad/";
            },},{id: "urdu_poetry-چراغ-لے-کے-نکلنا-کہ-شب-بسر-کرنا",
          title: 'چراغ لے کے نکلنا کہ شب بسر کرنا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/chiragh-le-ke-nikalna/";
            },},{id: "urdu_poetry-اب-تو-ہر-سمت-فرشتے-نظر-آتے-ہیں-مجھے",
          title: 'اب تو ہر سمت فرشتے نظر آتے ہیں مجھے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ab-to-har-simt/";
            },},{id: "urdu_poetry-بوجھل-سی-طبیعت-ہے-کوئی-کام-نہیں-ہے",
          title: 'بوجھل سی طبیعت ہے، کوئی کام نہیں ہے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/bojhal-si-tabiyat/";
            },},{id: "urdu_poetry-راز-ہوں-راز-ہی-رہنا-ہے-مجھے",
          title: 'راز ہوں راز ہی رہنا ہے مجھے',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/raaz-hoon-raaz-hi-rehna/";
            },},{id: "urdu_poetry-تسبیحِ-محمدﷺ-میں-یوں-مصروف-قلم-ہو",
          title: 'تسبیحِ محمدﷺ میں یوں مصروف قلم ہو',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/tasbeeh-e-muhammad-mein-yoon-masroof-qalam-ho/";
            },},{id: "urdu_poetry-تُو-ﷺ-نے-اغیار-کو-اپنوں-کے-برابر-سمجھا",
          title: 'تُو (ﷺ) نے اغیار کو اپنوں کے برابر سمجھا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/naat/tu-ne-aghyar-ko-apnon-ke-barabar-samjha/";
            },},{id: "urdu_poetry-اب-ہے-تعبیر-کے-دھوکے-میں-سرابوں-کا-سفر",
          title: 'اب ہے تعبیر کے دھوکے میں سرابوں کا سفر',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/ab-hai-tabeer/";
            },},{id: "urdu_poetry-تم-سے-زیادہ-کون-حسیں-ہے",
          title: 'تم سے زیادہ کون حسیں ہے!',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/tum-se-zyada-kaun-haseen-hai/";
            },},{id: "urdu_poetry-گریہ",
          title: 'گریہ',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/nazm/girya/";
            },},{id: "urdu_poetry-یادِ-گزشتگاں-کا-نمکدان-مت-اٹھا",
          title: 'یادِ گزشتگاں کا نمکدان مت اٹھا',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/yaad-e-guzishtagan-ka-namakdan/";
            },},{id: "urdu_poetry-جنبش-اِس-طور-مرے-پیکرِ-نخچیر-میں-ہو",
          title: 'جنبش اِس طور مرے پیکرِ نخچیر میں ہو',
          description: "",
          section: "Urdu_poetry",handler: () => {
              window.location.href = "/urdu/poetry/ghazal/jumbish-is-taur-mere-paikar/";
            },},{id: "urdu_posts-پاکستان-کی-عالمی-امن-کے-لئے-دہشت-گردی-کے-خلاف-جنگ",
          title: 'پاکستان کی عالمی امن کے لئے دہشت گردی کے خلاف جنگ',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/pakistan-ki-dehshat-gardi-ke-khilaf-jang/";
            },},{id: "urdu_posts-عید-39-اپنوں-39-کے-ساتھ",
          title: 'عید &amp;#39;اپنوں&amp;#39; کے ساتھ',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/eid-apnon-ke-saath/";
            },},{id: "urdu_posts-محمد-احسان-اللہ-خان",
          title: 'محمد احسان اللہ خان',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/muhammad-ehsan-ullah-khan/";
            },},{id: "urdu_posts-آئی-ایل-ایم-میں-احبابِ-دلآویز-کے-ساتھ-ایک-شام",
          title: 'آئی ایل ایم میں احبابِ دلآویز کے ساتھ ایک شام',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/ilm-college-mein-ek-shaam/";
            },},{id: "urdu_posts-ہمہ-دم-کالج-ہمہ-دم-جنت",
          title: 'ہمہ دم کالج۔۔۔ ہمہ دم جنت',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/hama-dam-college-hama-dam-jannat/";
            },},{id: "urdu_posts-دل-کو-پیٹوں-کہ",
          title: 'دل کو پیٹوں کہ۔۔۔',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/dil-ko-peetoun-ke/";
            },},{id: "urdu_posts-سائنسی-سوسائیٹیاں-اور-نمائشی-میلے",
          title: 'سائنسی سوسائیٹیاں اور نمائشی میلے',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/science-societies-aur-numaishi-mele/";
            },},{id: "urdu_posts-لاہور-سائنس-میلہ",
          title: 'لاہور سائنس میلہ',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/lahore-science-mela/";
            },},{id: "urdu_posts-نئی-حکومت-اور-سائنسی-شعور",
          title: 'نئی حکومت اور سائنسی شعور',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/nai-hukoomat-aur-scienci-shaoor/";
            },},{id: "urdu_posts-ڈاکٹر-احمد-بلال-اعوان",
          title: 'ڈاکٹر احمد بلال اعوان',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/dr-ahmad-bilal-awan/";
            },},{id: "urdu_posts-حلقہ-اربابِ-ذوق-ساہیوال-اردو-کا-مستقبل-اور-اکیسویں-صدی",
          title: 'حلقہ اربابِ ذوق ساہیوال، اردو کا مستقبل اور اکیسویں صدی',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/halqa-e-arbab-e-zauq-aur-urdu-ka-mustaqbil/";
            },},{id: "urdu_posts-کچھ-ذکر-پاکستان-کے-عالمی-شہرت-یافتہ-ماہرِ-طبیعیات-ڈاکٹر-ریاض-الدین-کا",
          title: 'کچھ ذکر پاکستان کے عالمی شہرت یافتہ ماہرِ طبیعیات ڈاکٹر ریاض الدین کا...',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/urdu-riazuddin/";
            },},{id: "urdu_posts-ڈاکٹر-عمران-انور",
          title: 'ڈاکٹر عمران انور',
          description: "",
          section: "Urdu_posts",handler: () => {
              window.location.href = "/urdu/blogs/dr-imran-anwar/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%7A%61%6D@%61%6E%6C.%67%6F%76", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mbilalazam", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/2047024", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/muhammad-bilal-azam", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-0272-8287", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=WfHM6RIAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/teckyonAI", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
