export const contacts = {
  email: "khajamujahiddin@gmail.com",
  linkedin: "https://www.linkedin.com/in/khaja-muj-76b529410",
  github: "https://github.com/khajamujahid"
};

export const projects = [
  {
    title: "KMC POS",
    category: "KMC · Tablet POS",
    isNew: true,
    desc: "Android tablet point of sale for small stores, sold as part of a monthly SaaS. Convenience, Liquor (age check), and Pizza (orders and delivery) modes. Offline-first, then sync. Register rules stay behind modular Android host shims, with local sql.js and IndexedDB storage, Android Keystore credential wrapping, and an explicit reset when switching store type so one vertical does not leak into another.",
    links: [],
    tags: ["Android", "Offline-first", "sql.js", "IndexedDB", "Android Keystore"],
    preview: `mode = store.vertical
sale = pos.checkout(cart, { offline: true })
sync.enqueue(sale)`
  },
  {
    title: "KMC Companion",
    category: "KMC · Owner app",
    isNew: true,
    desc: "Phone app for the store owner. Scan invoices with AI and manage stock remotely, alongside the tablet register.",
    links: [],
    tags: ["Mobile", "Invoice scanning", "Inventory"],
    preview: `invoice = scan.extract(photo)
stock.apply(invoice.lines)
owner.review(stock)`
  },
  {
    title: "KMC Driver",
    category: "KMC · Delivery",
    isNew: true,
    desc: "Delivery driver app for pizza orders placed through KMC POS.",
    links: [],
    tags: ["Mobile", "Delivery", "Pizza"],
    preview: `order = queue.next(driver)
route = deliver(order)
status.update(order, "delivered")`
  },
  {
    title: "KMC Provider",
    category: "KMC · Admin",
    isNew: true,
    desc: "Admin web app for managing KMC stores and licenses.",
    links: [{ label: "Live app", url: "https://kmc-provider.vercel.app" }],
    tags: ["Admin", "Stores", "Licenses"],
    preview: `store = admin.provision(license)
store.modes = ["convenience", "liquor", "pizza"]`
  },
  {
    title: "Bella Luna Pizza",
    category: "Mobile · Ordering",
    isNew: true,
    desc: "Expo and TypeScript pizza ordering app, built with AI-assisted engineering. Pricing stays aligned between the client, shared web APIs, and the Neon database, checked by end-to-end tests. Signed over-the-air releases ship through GitHub Actions and EAS.",
    links: [],
    tags: ["Expo", "TypeScript", "Neon", "GitHub Actions", "EAS"],
    preview: `price = pricing.quote(cart)
assert price == neon.snapshot(order)
eas.publish(ota)`
  },
  {
    title: "Applykar",
    category: "Agentic · MCP",
    isNew: true,
    desc: "Agentic job-application platform. A bearer-authenticated MCP server exposes tools for search, queueing, profile answers, and verification codes. The browser form-filling agent does not invent answers for unmapped required fields, and CAPTCHA stops for a human before anything is submitted.",
    links: [],
    tags: ["MCP", "pgvector", "Browser agent", "HITL"],
    preview: `jobs = mcp.call("search_jobs")
fill(form, answers, { fabricate: false })
if (captcha) handoff.human()`
  },
  {
    title: "VERITAS HITL Platform",
    category: "AI · Forensics",
    isNew: true,
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop",
    desc: "Human-in-the-loop multimodal fake news detection: Gemini extracts verifiable claims (strict Pydantic schema), Google Fact Check API feeds forensic reports, plus image/video forensics (ELA, EXIF, reverse search). Celery + Redis workers keep the API responsive; React/Tailwind dashboard; Docker Compose.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/veritas-hitl-platform" }],
    tags: ["Python", "Gemini", "Celery", "Redis", "React", "Docker"],
    preview: `claim = gemini.extract(article)
facts = fact_check_api.verify(claim)
report = forensics.ela(image)`
  },
  {
    title: "MIKA OS / Clinical AI Agent",
    category: "Clinical AI · RAG",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    desc: "Full-stack clinical RAG companion: FastAPI + LangChain retrieves from ChromaDB (HuggingFace embeddings) before Gemini generation over synthetic patient data. Hallucination guardrails constrain answers to retrieved context; Next.js 3D clinical UI.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/Clinical-AI-Agent" }],
    tags: ["FastAPI", "LangChain", "RAG", "ChromaDB", "Next.js"],
    preview: `docs = chroma.similarity_search(q, k=4)
answer = gemini.generate(context=docs)
assert grounded(answer, docs)`
  },
  {
    title: "Pedestrian & Cyclist Segmentation (U-Net)",
    category: "Computer Vision",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=800&auto=format&fit=crop",
    desc: "Pixel-level segmentation of pedestrians and cyclists in urban scenes using a U-Net architecture — computer vision engineering for perception-style tasks.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/-Self-Driving-Car-Pedestrian-and-Cyclist-Segmentation" }],
    tags: ["Computer Vision", "U-Net", "Deep Learning", "Python"],
    preview: `mask = unet.predict(frame)
overlay = colorize(mask)
iou = evaluate(overlay, labels)`
  },
  {
    title: "Multimodal Fake News Detection",
    category: "NLP · Research",
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=800&auto=format&fit=crop",
    desc: "Research-oriented multimodal misinformation detector that fuses text and visual signals — the academic counterpart to VERITAS.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/Multimodel-Fake-News-Detection" }],
    tags: ["NLP", "Computer Vision", "Python", "ML"],
    preview: `feats = fuse(text_emb, image_emb)
score = classifier.predict(feats)
label = "misinfo" if score > τ else "credible"`
  },
  {
    title: "SVHN Dataset Analysis",
    category: "Computer Vision",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
    desc: "Street View House Numbers (SVHN) exploration and transfer-learning analysis — digit recognition on real-world, noisy street imagery with classic CV evaluation workflows.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/-Street-View-House-Numbers-Dataset-Analysis" }],
    tags: ["PyTorch", "Transfer Learning", "CV", "Python"],
    preview: `ds = load_svhn(split="train")
model = transfer_learn(backbone="resnet")
acc = evaluate(model, ds.test)`
  },
  {
    title: "Cloud Data Pipeline Optimization",
    category: "Data Engineering",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    desc: "Cloud-oriented ETL/ELT pipeline work focused on throughput, cost, and reliability — batch + streaming patterns for analytics-ready data on cloud object storage and warehouses.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/Cloud-Based-Data-Pipeline-Optimization" }],
    tags: ["ETL", "Cloud", "Python", "Data Engineering"],
    preview: `job = pipeline.stage("extract").transform().load()
metrics = job.run(parallelism=8)
assert metrics.sla_met`
  },
  {
    title: "Customer Segmentation (ML)",
    category: "Machine Learning",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    desc: "Unsupervised customer segmentation with clustering techniques to surface actionable cohorts for marketing and product decisions — feature engineering through cluster profiling.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/Customer-Segmentation-Using-Machine-Learning" }],
    tags: ["Clustering", "scikit-learn", "Python", "Analytics"],
    preview: `X = scale(features)
labels = kmeans.fit_predict(X)
profiles = summarize(df, labels)`
  },
  {
    title: "Retail Sales Analysis Dashboard",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop",
    desc: "Interactive retail sales analytics dashboard covering revenue trends, category performance, and operational KPIs for decision-ready reporting.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahid/Retail-Sales-Analysis-Dashboard" }],
    tags: ["Dashboard", "BI", "SQL", "Analytics"],
    preview: `kpi = sales.revenue.by("region")
chart = dashboard.add(kpi, type="trend")
export(chart, format="png")`
  },
  {
    title: "Adventure Works Analytics",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=800&auto=format&fit=crop",
    desc: "End-to-end analysis of Adventure Works manufacturing and bike-sales data — insights and decision support for growth, efficiency, and product performance.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/Adventure_Works" }],
    tags: ["Power BI", "SQL", "Analytics", "Manufacturing"],
    preview: `model = adventure_works.star_schema()
report = build_kpis(model)
publish(report)`
  },
  {
    title: "Automobile Sales Dashboard",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop",
    desc: "Norway automobile sales dashboard analyzing brand performance and market dynamics with interactive visuals for comparative brand insights.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/Automobile_cars" }],
    tags: ["Power BI", "Dashboard", "Market Analysis"],
    preview: `by_brand = sales.group("brand").sum("units")
rank = by_brand.sort(desc=True)
dashboard.card(rank)`
  },
  {
    title: "E-Commerce Power BI Dashboard",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    desc: "Sales analysis report for an e-commerce store with KPIs and charts for profit, sales volume, and quantity — built for clear operational storytelling.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/E-Commerce-PowerBI" }],
    tags: ["Power BI", "E-Commerce", "KPI", "Analytics"],
    preview: `profit = orders.sum("profit")
qty = orders.sum("qty")
page.add_kpis([profit, qty, aov])`
  },
  {
    title: "HR Analytics Dashboard",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop",
    desc: "Power BI HR analytics report that makes workforce metrics easy to explore across states and categories for business stakeholders.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/HR-Analytics-Dashboard" }],
    tags: ["Power BI", "HR", "Dashboard", "Analytics"],
    preview: `attrition = hr.filter(status="left")
view = slice(attrition, by=["state", "dept"])
publish(view)`
  },
  {
    title: "Manufacturing Analytics",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
    desc: "Manufacturing sales dashboards and MySQL-backed reporting for yearly performance — operational reports tailored to plant and product stakeholders.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/Manufacturing-Analytics" }],
    tags: ["Power BI", "MySQL", "Manufacturing", "Reporting"],
    preview: `yearly = sql.query("SELECT year, sales FROM facts")
dashboard = build_yearly(yearly)
export(dashboard)`
  },
  {
    title: "Comparative Company Analysis",
    category: "Analytics · Forecast",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    desc: "Side-by-side company dataset comparison with forecasting overlays — an interactive dashboard for clearer competitive and planning decisions.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/Comparitive_Analysis" }],
    tags: ["Power BI", "Forecasting", "Analytics"],
    preview: `a, b = load_companies()
forecast = compare_forecast(a, b, horizon=12)
dashboard.plot(forecast)`
  },
  {
    title: "Power BI Sales Dashboard",
    category: "Analytics · BI",
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=800&auto=format&fit=crop",
    desc: "E-commerce sales dashboard in Power BI focused on clean KPI storytelling — revenue, volume, and category performance at a glance.",
    links: [{ label: "GitHub", url: "https://github.com/khajamujahiddin/Powerbi" }],
    tags: ["Power BI", "Sales", "Dashboard"],
    preview: `page = pbix.add_page("Sales")
page.kpi("Revenue").chart("Category Mix")
refresh(page)`
  }
];

export const experience = [
  {
    role: "Senior AI/ML Scientist",
    company: "Vanguard",
    years: "Aug 2026 – Present",
    bullets: [
      "Own enterprise AI/ML initiatives from problem framing through deployment, building generative AI, NLP, and predictive models in Python, PyTorch, and scikit-learn.",
      "Shipped multi-step agentic workflows and RAG pipelines on pgvector and ChromaDB, indexing 5M+ documents and policies for sub-2-second decision support.",
      "Built Kafka, PySpark, Databricks, and Snowflake pipelines for 12M+ daily transactions, with statistical evaluation, hallucination and drift guardrails, and FastAPI inference services on AWS and Azure."
    ]
  },
  {
    role: "AI Software Engineer",
    company: "Optum",
    years: "Jul 2025 – Jul 2026",
    bullets: [
      "Built production Python and FastAPI services and AI data pipelines for Optum Real, the real-time claims, eligibility, and coverage platform.",
      "Shipped digital prior-authorization workflows that evaluate clinical rules and send ambiguous cases to a person, with Azure, Dragon Copilot, and Microsoft Foundry inside clinical workflows.",
      "Productionized governed RAG and agentic workflows on Databricks over guidelines, policies, and claims, including PySpark and Delta Lake pipelines for X12 EDI and LLM extraction of ICD-10 and CPT evidence."
    ]
  },
  {
    role: "Software Engineer",
    company: "Staples",
    years: "Jan 2022 – Jul 2023",
    bullets: [
      "Built high-concurrency Java, Spring Boot, and Python microservices for Staples.com and store checkout on Kafka and Couchbase.",
      "Delivered catalog, account, order, invoicing, and delivery APIs for Staples Advantage, including cXML PunchOut and X12 EDI so enterprise buyers could order from their own procurement systems.",
      "Engineered Kafka pipelines for order capture, payment authorization, fraud screening, and inventory allocation through peak Back-to-School, Holiday, and Black Friday traffic."
    ]
  },
  {
    role: "Software Engineer",
    company: "SRIK Consulting and Services",
    years: "Aug 2019 – Dec 2021",
    bullets: [
      "Built core commerce modules for QePOS, a Manchester retail point-of-sale and e-commerce platform: orders, multi-location inventory, barcode and SKU lookup, promotions, and checkout.",
      "Developed Python and Java APIs and PostgreSQL and MySQL schemas so register sales and online inventory stayed in sync.",
      "Connected client ERP, accounting, warehouse, and logistics systems through REST and SOAP, TIBCO, and Mule ESB."
    ]
  }
];

export const skillsList = [
  {
    cat: "Generative & agentic AI",
    items: ["Generative AI", "Agentic workflows", "RAG", "LangGraph", "LangChain", "Multi-agent orchestration", "HITL", "Grounding evaluation"]
  },
  {
    cat: "Models & search",
    items: ["GPT-4", "Claude", "LLaMA", "BERT", "Azure OpenAI", "pgvector", "OpenSearch", "ChromaDB", "Databricks Vector Search"]
  },
  {
    cat: "Programming & backend",
    items: ["Python", "FastAPI", "Java", "Spring Boot", "TypeScript", "Next.js", "React", "gRPC", "Pydantic"]
  },
  {
    cat: "Data & streaming",
    items: ["Databricks", "PySpark", "Delta Lake", "Snowflake", "Kafka", "PostgreSQL", "Redis", "ETL/ELT"]
  },
  {
    cat: "Cloud & DevOps",
    items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "OpenTelemetry"]
  },
  {
    cat: "Security & delivery",
    items: ["HIPAA", "OAuth2", "JWT", "RBAC", "Responsible AI", "pytest", "Agile/Scrum"]
  }
];

export const educationList = [
  {
    title: "M.S., Data Science",
    place: "University of New Haven · New Haven, CT · Aug 2023 — May 2025",
    bullets: []
  },
  {
    title: "B.Tech, Computer Science",
    place: "May 2012",
    bullets: []
  }
];

export const stackLine = ["Python", "FastAPI", "LangGraph", "RAG", "Databricks", "Kafka", "Kubernetes"];

export const botAnswers = {
  skills: "I build with Python, FastAPI, LangGraph, LangChain, and RAG, plus Databricks, Kafka, PostgreSQL, and Docker/Kubernetes.",
  cloud: "I deploy on AWS and Azure, with Docker, Kubernetes, Terraform, and GitHub Actions. Databricks and Snowflake sit on the data side.",
  impact: "At Vanguard I work on agentic workflows and governed RAG. Before that I built AI services for Optum Real, commerce APIs at Staples, and the QePOS platform at SRIK Consulting and Services. I also build KMC, a monthly SaaS for small stores.",
  ml: "I hold an M.S. in Data Science and ship governed RAG, multi-agent workflows, and evaluation guardrails. Side projects include VERITAS, a clinical RAG agent, Applykar, and the KMC store products.",
  contact: "Email me at khajamujahiddin@gmail.com, or find me on LinkedIn and GitHub."
};
