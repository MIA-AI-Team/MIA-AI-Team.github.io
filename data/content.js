/* ==========================================================================
   MIA AI Team — Structured Content Data Layer
   Works offline (file://) and on static hosts (GitHub Pages).
   Edit this file to add projects, achievements, articles, or team members.
   ========================================================================== */

window.MIA_DATA = {
  org: {
    name: "MIA AI Team",
    parent: "M.I.A Robotics (Est. 2011)",
    founded: 2024,
    location: "Alexandria, Egypt",
    email: "made.in.alexandria.ai@gmail.com",
    githubOrg: "MIA-AI-Team",
    links: {
      github: "https://github.com/MIA-AI-Team",
      huggingface: "https://huggingface.co/Made-In-Alexandria-AI",
      instagram: "https://www.instagram.com/mia.robotics/",
      facebook: "https://www.facebook.com/mia.robotics",
      linkedin: "https://www.linkedin.com/company/mia-robotics/posts/",
      legacyBlog: "https://mia-ai-team.github.io/"
    }
  },


  achievements: [
    {
      id: "animalclef-2026-win",
      rank: "1st Place Worldwide",
      badgeStyle: "gold",
      event: "AnimalCLEF 2026 · CVPR & CLEF",
      date: "May 21, 2026",
      title: "1st Place Globally in Open-Set Multi-Species Animal Re-Identification",
      summary:
        "Competed against international researchers and MSc/PhD teams to build an open-set individual wildlife identification and clustering pipeline spanning Eurasian lynx, fire salamanders, loggerhead sea turtles, and Texas horned lizards.",
      quote:
        "\"Competing against global research teams with an open-set AI pipeline that identifies individual animals and clusters unseen identities — next stop: CLEF 2026 in Germany.\"",
      mediaType: "Instagram Reel",
      instagramUrl: "https://www.instagram.com/mia.robotics/reel/DYmq_ASMrko/",
      repoUrl: "https://github.com/MIA-AI-Team/AnimalCLEF26",
      paperUrl: "https://ceur-ws.org/Vol-4283/paper336.pdf",
      projectId: "animalclef26"
    },
    {
      id: "aic4-icmtc-3rd",
      rank: "3rd Place",
      badgeStyle: "bronze",
      event: "AIC / ICMTC 2026 Competition",
      date: "July 21, 2026",
      title: "3rd Place in Aerial UAV Target Tracking Under Strict Edge Constraints",
      summary:
        "Engineered UETrack, an uncertainty-aware aerial tracker capable of following tiny, fast-moving targets through occlusions and cluttered backgrounds while meeting strict latency and model-size budgets on CUDA L4 and NVIDIA Jetson ARM64.",
      quote:
        "\"Observe continuously. Intervene minimally. Commit only after confirmation. Release by default.\"",
      mediaType: "Instagram Post",
      instagramUrl: "https://www.instagram.com/mia.robotics/p/DbDmolKsLTp/",
      repoUrl: "https://github.com/MIA-AI-Team/aic4-phase2-uetrack",
      projectId: "uetrack"
    }
  ],

  projects: [
    {
      id: "animalclef26",
      shortName: "AnimalCLEF26",
      summary: "Recognizing individual animals across wildlife photos.",
      walkthrough: [
        "Photos may show a familiar animal from a new angle or one the system has never seen.",
        "The model compares whole images and matches local markings, then combines both scores.",
        "Photos are grouped by animal, including individuals missing from the reference set."
      ],
      repo: "AnimalCLEF26",
      name: "AnimalCLEF26 — Multi-Species Animal Re-ID",
      category: "competitions",
      categoryLabel: "Competition · Wildlife AI",
      badge: "1st Place Worldwide",
      badgeStyle: "gold",
      tagline:
        "Winning CVPR & CLEF 2026 solution for open-set individual animal identification and clustering across multiple wildlife species.",
      metricLabel: "Competition Result",
      metricValue: "1st Worldwide (CVPR & CLEF)",
      language: "Python / Notebooks",
      updated: "May 2026",
      tech: ["PyTorch", "MiewID", "WildFusion", "ALIKED + LightGlue", "DISK", "Chinese Whispers", "Optuna"],
      githubUrl: "https://github.com/MIA-AI-Team/AnimalCLEF26",
      instagramUrl: "https://www.instagram.com/mia.robotics/reel/DYmq_ASMrko/",
      paperUrl: "https://ceur-ws.org/Vol-4283/paper336.pdf",
      extraLinks: [
        {
          label: "CLEF 2026 Paper (CEUR-WS PDF)",
          url: "https://ceur-ws.org/Vol-4283/paper336.pdf"
        }
      ],
      contributors: [
        "Seifeldin Elkerdany (Lead)",
        "Mohamed Elbassat (Lead)",
        "Gamal Abouelhamd",
        "Mohamed Hisham",
        "Jana Ghoneim",
        "Mohamed Elboraay",
        "Assem Elkady"
      ],
      problem:
        "Identify individual animals in the wild under open-set conditions where query images may belong to previously unseen individuals, across visually diverse species with severe pose, lighting, and background variations.",
      pipeline: [
        {
          en: ["Prepare the image","Adjust contrast and edges to make each species’ markings easier to see."],
          ar: ["تجهيز الصورة","ضبط التباين والحواف لإبراز العلامات المميّزة لكل نوع."],
          technical: "Species-Specific Preprocessing (CLAHE / Red-Channel / Sobel Edges)"
        },
        {
          en: ["Compare overall appearance","Represent each animal with a vector that captures its visual features."],
          ar: ["مقارنة المظهر العام","تمثيل كل حيوان بمتجه يصف سماته البصرية."],
          technical: "Global Embeddings (MiewID-MSv3 + SphereFace & ArcFace Fine-Tuning)"
        },
        {
          en: ["Match local markings","Check whether distinctive points line up across photographs."],
          ar: ["مطابقة العلامات الموضعية","التحقق من تطابق النقاط المميّزة بين الصور."],
          technical: "Local Keypoint Matching (WildFusion: ALIKED+LightGlue & DISK+LightGlue)"
        },
        {
          en: ["Combine similarity scores","Balance whole-image and local matches, then optionally reorder the candidates."],
          ar: ["دمج درجات التشابه","الموازنة بين مظهر الصورة والعلامات الموضعية مع إمكانية إعادة ترتيب المرشحين."],
          technical: "Calibrated Similarity Fusion + Optional k-Reciprocal Re-Ranking"
        },
        {
          en: ["Group photos by identity","Connect similar photos in a graph and cluster them by individual animal."],
          ar: ["تجميع الصور حسب الهوية","ربط الصور المتشابهة في رسم بياني وتجميع صور كل حيوان على حدة."],
          technical: "Chinese Whispers Weighted Graph Clustering (k-Core + Mutual-kNN)"
        },
        {
          en: ["Combine predictions","Merge predictions from multiple runs into the final groups."],
          ar: ["دمج التنبؤات","الجمع بين نتائج عدة تشغيلات لتكوين المجموعات النهائية."],
          technical: "Ensemble"
        }
      ],
      highlights: [
        "Species-tailored preprocessing in OpenCV (lynx sharpening/CLAHE/bilateral, turtle red-channel/gamma, salamander Sobel edge/gamma).",
        "Calibrated multi-matcher fusion combining MiewID global descriptors with ALIKED+LightGlue and DISK+LightGlue local geometry.",
        "Open-set clustering via weighted Chinese Whispers graph algorithms with k-core backbone and Optuna-tuned thresholds.",
        "Licensed under Apache-2.0 with reproducible training, tuning, and CSV ensembling notebooks."
      ]
    },
    {
      id: "uetrack",
      shortName: "UETrack",
      summary: "Following small, fast-moving targets in drone footage.",
      walkthrough: [
        "A drone video and two reference views of the target give the tracker its starting point.",
        "The tracker checks appearance, motion and position before accepting a new location.",
        "The system updates the target’s path and holds back uncertain matches to reduce drift."
      ],
      repo: "aic4-phase2-uetrack",
      name: "UETrack — Uncertainty-Aware UAV Tracking",
      category: "competitions",
      categoryLabel: "Competition · Edge & UAV",
      badge: "3rd Place · AIC/ICMTC",
      badgeStyle: "bronze",
      tagline:
        "ONNX-first uncertainty-aware aerial target tracker built for MTC-AIC4 Phase 2 with offline Docker deployments for CUDA L4 and NVIDIA Jetson ARM64.",
      metricLabel: "Deployment Targets",
      metricValue: "ONNX · CUDA L4 & Jetson ARM64",
      language: "Python / Shell",
      updated: "Jul 2026",
      tech: ["ONNX Runtime", "PyTorch", "Fast-iTPN", "TP-MoE", "CENTER Head", "CUDA 13", "Jetson ARM64", "Docker"],
      githubUrl: "https://github.com/MIA-AI-Team/aic4-phase2-uetrack",
      instagramUrl: "https://www.instagram.com/mia.robotics/p/DbDmolKsLTp/",
      extraLinks: [],
      contributors: [
        "Abram Raafat",
        "Mostafa Mokhtar",
        "Esraa Khaled",
        "Omar A. Hassan",
        "Hana Ramah"
      ],
      problem:
        "Track tiny, fast-moving targets from UAV footage through occlusions, motion blur, and distractor backgrounds while adhering to strict real-time speed and edge compute constraints.",
      pipeline: [
        {
          en: ["Set the reference","Start with two views of the target."],
          ar: ["تحديد المرجع","البدء بصورتين مرجعيتين للهدف."],
          technical: "Two-Template Input"
        },
        {
          en: ["Locate the target","Estimate the target’s position in each video frame."],
          ar: ["تحديد موقع الهدف","تقدير موقع الهدف في كل إطار من الفيديو."],
          technical: "Fast-iTPN Layer-4 Backbone + TP-MoE + CENTER Head (ONNX-First)"
        },
        {
          en: ["Check confidence","Flag uncertain predictions without modifying the tracker."],
          ar: ["فحص الثقة","تمييز التنبؤات غير المؤكدة دون تعديل المتتبّع."],
          technical: "Non-Intrusive Uncertainty Runtime Controller (uetrack/runtime/)"
        },
        {
          en: ["Check the motion","Compare appearance, geometry and movement across frames."],
          ar: ["مراجعة الحركة","مقارنة المظهر والشكل والحركة بين الإطارات."],
          technical: "Visual + Geometric + Motion + Temporal Evidence Fusion"
        },
        {
          en: ["Hold unusual detections","Wait briefly for more evidence when a location looks unlikely."],
          ar: ["تعليق الرصد غير المعتاد","انتظار أدلة إضافية عند ظهور موقع غير متوقع."],
          technical: "Short-Lived Anomaly Quarantine"
        },
        {
          en: ["Update the path","Add confirmed positions to the trajectory and discard noise."],
          ar: ["تحديث المسار","إضافة المواقع المؤكدة واستبعاد التشويش."],
          technical: "Confirmed Trajectory Commit / Noise Rejection"
        }
      ],
      highlights: [
        "ONNX-first inference package with checkpoint-compatible PyTorch fallback for deterministic deployment.",
        "Non-intrusive uncertainty runtime controller that quarantines sudden anomalies until multi-frame evidence confirms a true trajectory shift.",
        "Self-contained offline Docker images for both server GPUs (Dockerfile.l4) and embedded NVIDIA Jetson ARM64 (Dockerfile.jetson).",
        "Includes competition predictor adapter and GPU-free smoke test suite."
      ]
    },
    {
      id: "edgeattnet",
      shortName: "EdgeAttNet + DINOv3",
      summary: "Tracing individual filaments across the Sun’s surface.",
      walkthrough: [
        "A 2048 × 2048 solar image captured in hydrogen-alpha light is split into smaller crops.",
        "DINOv3 extracts features. EdgeAttNet traces boundaries and CatBoost filters candidates.",
        "Each detected filament gets its own mask, so nearby structures can be studied separately."
      ],
      repo: "EdgeAttNet-DINOv3-Filament-Segmentation",
      name: "EdgeAttNet + DINOv3 Solar Filament Segmentation",
      category: "vision",
      categoryLabel: "Scientific Computer Vision",
      badge: "0.4751 Val PQ",
      badgeStyle: "brand",
      tagline:
        "High-resolution 2048×2048 H-alpha solar filament instance segmentation combining DINOv3 ConvNeXt-Base, multiscale EdgeAttNet, D4 TTA8, and CatBoost filtering.",
      metricLabel: "Validation Panoptic Quality",
      metricValue: "0.4751 PQ (IoU > 0.5)",
      language: "Python / Notebooks",
      updated: "Nov 2026",
      tech: ["PyTorch 2.11", "DINOv3 ConvNeXt-Base", "EdgeAttNet", "8-Way D4 TTA", "Hysteresis Decoding", "CatBoost", "Hugging Face"],
      githubUrl: "https://github.com/MIA-AI-Team/EdgeAttNet-DINOv3-Filament-Segmentation",
      instagramUrl: null,
      extraLinks: [
        {
          label: "Hugging Face Weights",
          url: "https://huggingface.co/youssefElghanam191/edgeattnet-dinov3-convnext-base"
        }
      ],
      contributors: ["Esraa Khaled", "Youssef Elghanam"],
      problem:
        "Segment delicate, elongated solar filaments as distinct instances in full-resolution 2048×2048 H-alpha solar observatory imagery (MAGFiLO 1.0 Kaggle 2026) with multi-annotator consensus.",
      pipeline: [
        {
          en: ["Read the solar image","Start with a full-resolution hydrogen-alpha observation."],
          ar: ["قراءة الصورة الشمسية","البدء بصورة كاملة الدقة ملتقطة في نطاق هيدروجين ألفا."],
          technical: "2048×2048 H-Alpha Image"
        },
        {
          en: ["Extract features","Divide the image into smaller regions and encode their visual patterns."],
          ar: ["استخراج السمات","تقسيم الصورة إلى مناطق أصغر وترميز أنماطها البصرية."],
          technical: "1024px Crops + DINOv3 ConvNeXt-Base Encoder"
        },
        {
          en: ["Trace filament edges","Combine features at several scales to identify narrow boundaries."],
          ar: ["تحديد حواف الخيوط","دمج السمات بمقاييس مختلفة لتحديد الحواف الدقيقة."],
          technical: "Multiscale EdgeAttNet Decoder (Two 4-Head Edge-Guided Self-Attention Blocks, EMA 0.99)"
        },
        {
          en: ["Compare eight orientations","Combine predictions from rotations and reflections of each crop."],
          ar: ["مقارنة ثمانية اتجاهات","دمج تنبؤات النسخ المدورة والمعكوسة لكل جزء."],
          technical: "FP16 8-Way D4 TTA"
        },
        {
          en: ["Build candidate masks","Grow regions from high-confidence pixels and remove small fragments."],
          ar: ["بناء الأقنعة المرشحة","توسيع المناطق انطلاقًا من النقاط عالية الثقة وإزالة الأجزاء الصغيرة."],
          technical: "Hysteresis Thresholding (Support 0.15 / Seed 0.90 / Min 150px)"
        },
        {
          en: ["Filter candidates","Score each region using its measured features to remove false detections."],
          ar: ["تصفية المناطق","تقييم خصائص كل منطقة لاستبعاد الاكتشافات الخاطئة."],
          technical: "31-Feature CatBoost Regressor (4-Fold Temporal GroupKFold, 2-Day Embargo)"
        },
        {
          en: ["Export the masks","Encode each remaining filament as a separate mask."],
          ar: ["تصدير الأقنعة","ترميز كل خيط متبقٍ في قناع منفصل."],
          technical: "COCO RLE"
        }
      ],
      highlights: [
        "Reproduced 0.4751 pooled multi-annotator Validation PQ on Kaggle (566 train / 141 validation split).",
        "Two 4-head edge-guided self-attention blocks preserve fine filament boundaries where standard decoders blur.",
        "31-feature CatBoost component filter trained with 2-day temporal embargo prevents data leakage across solar rotations.",
        "Pinned Hugging Face weights with SHA-256 verification and 22 CPU pytest contract tests."
      ]
    },
    {
      id: "uniassist",
      shortName: "UniAssist",
      summary: "Supporting university coursework in Arabic and English.",
      walkthrough: [
        "Students bring questions and code. Instructors set rubrics and link assignment repositories.",
        "The workspace connects AI tutoring with lab guidance and grading assistance for staff.",
        "Students get private guidance. Instructors review evidence before releasing grades."
      ],
      repo: "UniAssist",
      name: "UniAssist — Bilingual University AI Workspace",
      category: "applied",
      categoryLabel: "Applied AI · Full-Stack EdTech",
      badge: "EN + Arabic RTL",
      badgeStyle: "ok",
      tagline:
        "Bilingual, human-supervised university task and assessment workspace featuring private EN/AR AI tutoring, versioned rubrics, and GitHub commit-pinned repo evidence.",
      metricLabel: "Full-Stack Architecture",
      metricValue: "Next.js 16 · FastAPI · PostgreSQL",
      language: "Python / TypeScript",
      updated: "Sep 2026",
      tech: ["Next.js 16", "TypeScript", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "KaTeX", "Playwright", "Docker"],
      githubUrl: "https://github.com/MIA-AI-Team/UniAssist",
      instagramUrl: null,
      extraLinks: [],
      contributors: [
        "Mohamed Hisham",
        "Gamal Abouelhamd",
        "Esraa Khaled",
        "dandyidk"
      ],
      problem:
        "Universities need AI tutoring and grading assistance that respects academic integrity, supports native English and Arabic RTL workflows, and keeps professors in full control of grade release.",
      pipeline: [
        {
          en: ["Open the workspace","Display coursework, formatted text and equations in English or Arabic."],
          ar: ["فتح مساحة الدراسة","عرض المهام والنصوص والمعادلات بالعربية أو الإنجليزية."],
          technical: "Next.js 16 Frontend (EN/AR RTL + Markdown/KaTeX)"
        },
        {
          en: ["Manage course data","Connect the interface to the database through the application API."],
          ar: ["إدارة بيانات المقررات","ربط الواجهة بقاعدة البيانات عبر واجهة برمجة التطبيق."],
          technical: "FastAPI + SQLAlchemy + Alembic + PostgreSQL (asyncpg)"
        },
        {
          en: ["Provide guidance","Support tutoring, lab work and instructor review of assignments."],
          ar: ["تقديم الإرشاد","مساعدة الطلاب في المعامل ودعم المدرّسين عند مراجعة المهام."],
          technical: "In-Process AI Service (Rate-Limited Tutoring, Lab Guidance, Staff Grading Assist)"
        },
        {
          en: ["Link submission evidence","Preserve a snapshot of the submitted code and its revision history."],
          ar: ["ربط أدلة التسليم","حفظ نسخة محددة من الكود وسجل تعديلاته للمراجعة."],
          technical: "Public GitHub Repo Evidence Sync (Up to 100 Commits + Pinned Archive Snapshots)"
        }
      ],
      highlights: [
        "Private task-linked EN/AR AI tutoring with shareable/revocable transcript snapshots and lab guidance mode.",
        "Student submissions up to 25 MiB (code parsed safely, never executed), versioned rubrics, and explicit professor grade release.",
        "Team roster workflow with student consent, staff approval, roster locking on first submission, and commit-pinned GitHub archive evidence.",
        "Admin operations console with content-free audit logs, Docker Compose stack, and Playwright E2E test suite."
      ]
    },
    {
      id: "sarf-ai",
      shortName: "SARF AI",
      summary: "Helping Alexandria dispatch flood response vehicles.",
      walkthrough: [
        "Rainfall forecasts, local drainage data and residents’ reports describe flood conditions.",
        "Specialist agents assess risk and interpret photos and messages. An allocator matches vehicles to areas.",
        "Dispatchers review a verified allocation plan and can approve or reject it."
      ],
      repo: "SARF-AI",
      name: "SARF AI — Autonomous Urban Flood Management",
      category: "applied",
      categoryLabel: "Multi-Agent Systems · Civic AI",
      badge: "Alexandria Pilot",
      badgeStyle: "brand",
      tagline:
        "Multi-agent urban flood assessment and emergency pump/vehicle allocation system piloted on Alexandria micro-areas (Smouha, Sporting, Raml) with human-in-the-loop verification.",
      metricLabel: "Orchestration Engine",
      metricValue: "LangGraph · Gemini · FastAPI",
      language: "Python 100%",
      updated: "Dec 2026",
      tech: ["LangGraph", "Google Gemini", "FastAPI", "Pydantic v2", "Open-Meteo API", "OSRM Routing", "Streamlit", "pytest"],
      githubUrl: "https://github.com/MIA-AI-Team/SARF-AI",
      instagramUrl: null,
      extraLinks: [],
      contributors: [
        "Hana Ramah",
        "Gamal Abouelhamd",
        "Esraa Khaled",
        "Mohamed Elhofy",
        "dandyidk"
      ],
      problem:
        "Heavy winter squalls in Alexandria rapidly overwhelm localized drainage zones; dispatchers must fuse live rainfall forecasts, infrastructure vulnerability, and Egyptian Arabic citizen reports with photos.",
      pipeline: [
        {
          en: ["Gather local evidence","Combine rainfall and drainage estimates with residents’ messages and photos."],
          ar: ["جمع البيانات المحلية","الجمع بين تقديرات الأمطار والصرف وبلاغات السكان وصورهم."],
          technical: "Open-Meteo 3h Rainfall + Drainage Susceptibility (R = 0.55*S_r + 0.45*(100 - Q_i))\n  + Multimodal Citizen Reports (Egyptian Arabic / English + Photos)"
        },
        {
          en: ["Analyze reports in parallel","Assess weather risk, interpret messages and inspect images at the same time."],
          ar: ["تحليل البلاغات بالتوازي","تقييم مخاطر الطقس وفهم الرسائل وفحص الصور في الوقت نفسه."],
          technical: "Parallel LangGraph Specialist Agents (Weather/Risk, Citizen NLP, Vision)"
        },
        {
          en: ["Assign vehicles","Match the available fleet to areas using route distances or straight-line estimates."],
          ar: ["توزيع المركبات","تخصيص المركبات للمناطق وفق مسافات الطرق أو المسافات المباشرة."],
          technical: "Greedy Fleet Allocator (OSRM / Haversine)"
        },
        {
          en: ["Verify the plan","Check the proposed assignments before passing them to an operator."],
          ar: ["التحقق من الخطة","فحص التوزيع المقترح قبل عرضه على المسؤول."],
          technical: "Deterministic Verification Gate"
        },
        {
          en: ["Request approval","Let the operator approve or reject the proposed response."],
          ar: ["طلب الموافقة","يتخذ المسؤول قرار الموافقة على الاستجابة المقترحة أو رفضها."],
          technical: "Streamlit Human-in-the-Loop Approve / Reject (HTTP 422 if unverified)"
        }
      ],
      highlights: [
        "Fuses real-time 3-hour precipitation forecasts with micro-area drainage profiles across Smouha, Sporting, and Raml.",
        "Handles multimodal Egyptian Arabic/English citizen flood reports via JSON or multipart photo uploads with offline alias grounding.",
        "Parallel LangGraph specialist agents feed a deterministic verification gate that enforces operator approval before dispatch.",
        "Includes offline weather fallback, Gemini key-pool failover, demo squall scenarios, and live/offline pytest suites."
      ]
    },
    {
      "id": "fawry",
      "shortName": "Fawry Surveillance",
      "name": "Fawry Surveillance Competition",
      "repo": "Fawry-Surveillance-Competition",
      "category": "competitions",
      "badgeStyle": "brand",
      "badge": "Competition entry",
      "metricValue": "MIA AI 25",
      "summary": "Matching faces across images and tracking pedestrians through video.",
      "walkthrough": [
        "The competition has two tasks, one using face images and one using video.",
        "Separate models compare faces and follow pedestrians across frames.",
        "The submission contains face matches and pedestrian trajectories."
      ],
      "arabic": [
        "مطابقة الوجوه بين الصور وتتبع المشاة في الفيديو.",
        "تضم المسابقة مهمتين، إحداهما لصور الوجوه والأخرى للفيديو.",
        "تقارن نماذج منفصلة الوجوه وتتبع المشاة عبر الإطارات.",
        "يشمل التسليم نتائج مطابقة الوجوه ومسارات المشاة.",
        "مشاركة في المسابقة"
      ],
      "githubUrl": "https://github.com/MIA-AI-Team/Fawry-Surveillance-Competition",
      "contributors": [
        "MIA AI 25"
      ],
      "tech": [
        "YOLOX",
        "FastReID",
        "Kaggle"
      ],
      "problem": "Match faces across different images and maintain consistent pedestrian tracks as people move through a scene.",
      "highlights": [
        "The team presented its approach to class imbalance and image preprocessing at Fawry.",
        "The repository separates the face matching notebook from the pedestrian tracking training and inference resources."
      ],
      "pipeline": [
        {
          "en": [
            "Prepare the inputs",
            "Organize the face images and video frames for the two tasks."
          ],
          "ar": [
            "تجهيز المدخلات",
            "تنظيم صور الوجوه وإطارات الفيديو للمهمتين."
          ],
          "technical": "Cleaned and aligned face images · video frames"
        },
        {
          "en": [
            "Compare faces",
            "Match images in the face re-identification task."
          ],
          "ar": [
            "مقارنة الوجوه",
            "مطابقة الصور في مهمة إعادة التعرّف على الوجوه."
          ],
          "technical": "Face re-identification notebook and model weights"
        },
        {
          "en": [
            "Track pedestrians",
            "In the video task, connect detections across successive frames."
          ],
          "ar": [
            "تتبّع المشاة",
            "ربط المشاهدات في إطارات الفيديو المتتابعة."
          ],
          "technical": "YOLOX detection · FastReID appearance features"
        }
      ],
      "photos": [
        [
          "presentation",
          "The team presents the class distribution to the panel.",
          "الفريق يعرض توزيع الفئات أمام اللجنة."
        ],
        [
          "preprocessing",
          "Team members explain how they prepared the images.",
          "أعضاء الفريق يشرحون خطوات تجهيز الصور."
        ],
        [
          "venue",
          "The entrance to Fawry’s offices.",
          "مدخل مقر فوري."
        ]
      ]
    },
    {
      "id": "object-pose",
      "shortName": "E2E Object Pose Estimator",
      "name": "End-to-End Object Pose Estimator",
      "repo": "E2E_Object_Pose_Estimator",
      "category": "vision",
      "badgeStyle": "brand",
      "badge": "Repository fork",
      "metricValue": "6D pose",
      "summary": "Estimating where an object is in 3D and which way it faces.",
      "walkthrough": [
        "A camera image shows one or more objects.",
        "The network separates objects, locates their centers and predicts their distance and orientation.",
        "Each pose combines a 3D position with a 3D rotation."
      ],
      "arabic": [
        "تقدير موقع الجسم واتجاهه في الفراغ ثلاثي الأبعاد.",
        "تظهر في صورة الكاميرا أجسام يراد تحديد مواضعها.",
        "تفصل الشبكة الأجسام وتحدد مراكزها وتقدّر المسافة والاتجاه.",
        "تجمع كل وضعية بين الموقع والدوران في ثلاثة أبعاد.",
        "نسخة متفرعة"
      ],
      "githubUrl": "https://github.com/MIA-AI-Team/E2E_Object_Pose_Estimator",
      "contributors": [
        "leob03 (upstream repository)"
      ],
      "tech": [
        "PoseCNN",
        "Instance segmentation",
        "6D pose estimation"
      ],
      "extraLinks": [
        {
          "label": "Original repository",
          "url": "https://github.com/leob03/E2E_Object_Pose_Estimator"
        },
        {
          "label": "Recorded results",
          "url": "https://github.com/MIA-AI-Team/E2E_Object_Pose_Estimator/blob/HEAD/gif/results.gif"
        },
        {
          "label": "PoseCNN paper",
          "url": "https://arxiv.org/abs/1711.00199"
        }
      ],
      "problem": "A bounding box locates an object in an image. Robotics tasks also need its distance from the camera and its orientation in space.",
      "highlights": [
        "The MIA repository is a fork of leob03/E2E_Object_Pose_Estimator.",
        "The PoseCNN-based architecture separates feature extraction from pose prediction."
      ],
      "pipeline": [
        {
          "en": [
            "Extract visual features",
            "Encode the image into feature maps."
          ],
          "ar": [
            "استخراج السمات",
            "تحويل الصورة إلى خرائط سمات بصرية."
          ],
          "technical": "Convolutional backbone"
        },
        {
          "en": [
            "Separate object instances",
            "Identify the pixels belonging to each object."
          ],
          "ar": [
            "فصل الأجسام",
            "تحديد البكسلات التي تنتمي إلى كل جسم."
          ],
          "technical": "Semantic labeling and instance segmentation"
        },
        {
          "en": [
            "Estimate position",
            "Combine the projected center with the predicted distance from the camera."
          ],
          "ar": [
            "تقدير الموقع",
            "دمج موضع المركز في الصورة مع المسافة المقدرة من الكاميرا."
          ],
          "technical": "3D translation (x, y, z)"
        },
        {
          "en": [
            "Estimate orientation",
            "Combine rotation and position to describe the full pose."
          ],
          "ar": [
            "تقدير الاتجاه",
            "دمج الدوران والموقع لوصف الوضعية الكاملة."
          ],
          "technical": "3D rotation + 3D translation"
        }
      ]
    }
  ],

  pillars: [
    {
      num: "01",
      title: "Open-Set Recognition & Wildlife AI",
      description:
        "Metric learning, local keypoint fusion (WildFusion, LightGlue), and graph clustering for identifying unseen individuals across species."
    },
    {
      num: "02",
      title: "Edge & Aerial Perception",
      description:
        "ONNX-first real-time visual tracking, uncertainty-aware runtime controllers, and embedded deployment on CUDA L4 and NVIDIA Jetson."
    },
    {
      num: "03",
      title: "Scientific Computer Vision",
      description:
        "High-resolution instance segmentation with foundation backbones (DINOv3), edge-guided attention, TTA, and gradient-boosted post-filtering."
    },
    {
      num: "04",
      title: "Bilingual & Civic Agentic AI",
      description:
        "Human-in-the-loop multi-agent orchestration (LangGraph), Egyptian Arabic/English NLP, and full-stack university & smart-city platforms."
    }
  ],

  articles: [
    {
      id: "knowledge-distillation",
      title: "Teaching Small Models to Think Big: A Guide to Knowledge Distillation",
      author: "Mohamed Hisham",
      date: "December 6, 2026",
      category: "Deep Learning",
      readTime: "19 min read",
      tags: ["knowledge-distillation", "model-compression", "self-distillation", "ai"],
      liveUrl: "https://mia-ai-team.github.io/posts/knowledge-distillation/",
      excerpt:
        "A complete guide to compressing large teacher networks into lightweight edge-ready students—covering response, feature, and relation knowledge, offline/online/self-distillation schemes, and interactive self-check quizzes."
    },
    {
      id: "word-embeddings",
      title: "From Words to Vectors: The Journey of Word Embeddings",
      author: "Ahmed Gabr & Salma Yehia",
      date: "November 2, 2024",
      category: "NLP",
      readTime: "22 min read",
      tags: ["nlp", "word-embeddings", "word2vec", "glove", "bert"],
      liveUrl: "https://mia-ai-team.github.io/posts/embeddings/",
      excerpt:
        "From sparse One-Hot Encoding, BoW, and TF-IDF to Cosine Similarity, Word2Vec (CBOW, Skip-Gram & Negative Sampling), GloVe, and contextual BERT embeddings—complete with diagrams, equations, and quizzes."
    }
  ],

  spotlightPhotos: [
    {
      badge: "MIA AI Team · 3 Years",
      title: "Representing Alexandria University",
      caption:
        "Celebrating 3 years of MIA AI Team's student-led AI research, competitions, and innovation at the Faculty of Engineering, Alexandria University.",
      localSrc: "images/mia-flag-alexandria.jpg",
      objectPosition: "center 45%"
    },
    {
      badge: "M.I.A AI Team · 2026",
      title: "The Team Behind the Systems",
      caption:
        "From winning 1st Place Worldwide at AnimalCLEF 2026 to building edge UAV trackers, solar vision models, and bilingual AI platforms in Alexandria.",
      localSrc: "images/mia-ai-group-alexandria.jpg",
      objectPosition: "center 38%"
    }
  ],

  gallery: [
    {
      title: "Machine Learning Bootcamp 2025",
      caption: "Hands-on foundational ML workshops and project sprints hosted by M.I.A AI in Alexandria.",
      localSrc: "images/bootcamp25-1.webp"
    },
    {
      title: "ML Bootcamp 2025 — Practical Labs",
      caption: "Mentoring cohorts through real datasets, model evaluation, and applied deep learning.",
      localSrc: "images/bootcamp25-2.webp"
    },
    {
      title: "Final Day in Training Phase",
      caption: "Wrapping up the intensive core AI training phase with project demos and peer reviews.",
      localSrc: "images/training-phase-end.webp"
    },
    {
      title: "First Offline Session",
      caption: "Launching M.I.A AI's in-person paper reviews, technical sessions, and collaborative tracks in 2024.",
      localSrc: "images/first-offline-session.webp"
    }
  ]
};
