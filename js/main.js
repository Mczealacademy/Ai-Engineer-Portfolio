const modules = [
  { name: 'Linux', logo: 'linux', free: true, topics: ['Essential commands: pwd, ls, cd, mkdir, cp, mv, rm, cat, grep, find', 'File system hierarchy, paths, pipes, redirection, and environment variables', 'Users, groups, ownership, permissions, chmod, and sudo', 'Processes, jobs, signals, package management, and services', 'Bash variables, conditionals, loops, functions, and practical shell scripts', 'SSH keys, secure remote login, and connecting to cloud machines'] },
  { name: 'Git & GitHub', logo: 'github', free: true, topics: ['Initialize repositories and configure Git identity', 'Stage changes, inspect diffs, and write meaningful commits', 'Branches, merging, resolving conflicts, and safe collaboration', 'Remotes, push, pull, fetch, and keeping forks in sync', 'Pull requests, code review, issues, and project workflows', 'Publish a static site with GitHub Pages; write a useful README'] },
  { name: 'Prompt Engineering', logoText: 'PE', free: true, topics: ['Zero-shot and few-shot prompting with examples', 'Role prompting, system prompts, and instruction hierarchy', 'Chain-of-thought techniques and structured task decomposition', 'Reusable prompt templates, variables, and output formats', 'Guardrails, prompt injection awareness, and responsible use', 'Iterative testing, evaluation, and prompt versioning'] },
  { name: 'Python', logo: 'python', topics: ['Variables, operators, strings, numbers, booleans, and type conversion', 'Lists, tuples, dictionaries, sets, and comprehensions', 'Conditionals, loops, exceptions, and clean control flow', 'Functions, scope, modules, packages, and imports', 'Classes, objects, inheritance, and practical OOP patterns', 'Files, JSON, APIs, virtual environments, pip, and dependency files'] },
  { name: 'SQL', logo: 'mysql', topics: ['DDL: CREATE, ALTER, TRUNCATE, and DROP', 'DML: INSERT, UPDATE, and DELETE', 'DQL: SELECT, WHERE, ORDER BY, GROUP BY, and HAVING', 'Joins: INNER, LEFT, RIGHT, FULL, and self joins', 'Subqueries, CTEs, views, and indexes', 'Window functions: OVER, PARTITION BY, ranking, and running totals'] },
  { name: 'NumPy & Pandas', logo: 'numpy', topics: ['NumPy arrays, dimensions, data types, indexing, and broadcasting', 'Pandas Series and DataFrames; load CSV, JSON, and tabular data', 'Inspect, clean, transform, and handle missing or duplicate values', 'Merge, join, concatenate, reshape, and apply functions', 'Groupby aggregation, sorting, filtering, and time-series basics', 'Visualize data with Matplotlib: charts, labels, and interpretation'] },
  { name: 'Machine Learning Basics', logo: 'scikitlearn', topics: ['Supervised vs. unsupervised learning and the ML workflow', 'Regression: linear models, features, training, and prediction', 'Classification: logistic regression, trees, and model pipelines', 'Train/validation/test splits, cross-validation, and leakage prevention', 'Evaluation: MAE, RMSE, accuracy, precision, recall, and F1', 'Build repeatable experiments with scikit-learn'] },
  { name: 'Deep Learning & Transformers', logo: 'pytorch', topics: ['Neural networks, layers, activations, loss, and optimization', 'PyTorch tensors, datasets, training loops, and GPU basics', 'Attention, self-attention, and transformer architecture', 'Tokenization, tokens, context windows, and embeddings', 'Use Hugging Face model hub, pipelines, and pretrained models', 'Fine-tune and evaluate a small model responsibly'] },
  { name: 'LLMs & APIs', logo: 'anthropic', topics: ['OpenAI, Gemini, Claude, and open-source Llama and Mistral models', 'API keys, environment variables, authentication, and safe secrets', 'Messages, roles, temperature, token limits, and cost awareness', 'Streaming responses, retries, rate limits, and error handling', 'Structured outputs, tool use, and function calling', 'Compare model behavior and select a fit-for-purpose model'] },
  { name: 'LangChain', logo: 'langchain', topics: ['Chat models, reusable prompts, and composable LCEL chains', 'Input/output schemas and structured output parsers', 'Conversation history and memory patterns', 'Tools, tool calling, and safe agent execution', 'Retrieval pipelines and integrations', 'Trace, test, and debug chains with clear evaluations'] },
  { name: 'LlamaIndex & RAG', logoText: 'RAG', topics: ['Document loaders, metadata, and source tracking', 'Chunking strategy, overlap, and context-aware segmentation', 'Embedding models, vector indexes, and ingestion pipelines', 'Retrieval, similarity thresholds, citations, and grounded answers', 'Reranking, hybrid search, and query transformations', 'Evaluate retrieval quality and reduce hallucinations'] },
  { name: 'Vector Databases', logo: 'postgresql', topics: ['Vector representations, distance metrics, and similarity search', 'Local indexes with FAISS and persistent collections with Chroma', 'Pinecone concepts: indexes, namespaces, metadata, and filtering', 'Upsert, query, update, and delete vector records', 'Choose dimensions, filters, and retrieval settings', 'Build a small semantic search workflow'] },
  { name: 'Fine-tuning', logo: 'huggingface', topics: ['When to prompt, use RAG, or fine-tune; data and cost trade-offs', 'Prepare, validate, split, and format instruction datasets', 'Parameter-efficient fine-tuning concepts: PEFT and LoRA', 'QLoRA, quantization, and resource-aware training basics', 'Training configuration, checkpoints, and reproducibility', 'Evaluate against a baseline for quality, safety, and regressions'] },
  { name: 'AI Agents', logo: 'langgraph', topics: ['Agent loops, state, planning, and tool selection', 'LangGraph nodes, edges, state, and controlled workflows', 'CrewAI roles, tasks, and collaborative agent patterns', 'AutoGen conversation patterns and human-in-the-loop checks', 'MCP concepts: tools, resources, and client/server roles', 'Multi-agent workflows, permissions, observability, and testing'] },
  { name: 'Image & Multimodal AI', logo: 'huggingface', topics: ['Stable Diffusion concepts, prompts, and image generation workflow', 'DALL·E prompting, iteration, and responsible image use', 'ComfyUI nodes, pipelines, and reproducible workflows', 'Whisper transcription, audio inputs, and speech-to-text use cases', 'Vision models: image inputs, OCR-style tasks, and visual Q&A', 'Combine text, image, and audio inputs into a multimodal application'] },
  { name: 'UI & Deployment', logo: 'streamlit', topics: ['Rapid app interfaces with Streamlit and Gradio', 'FastAPI endpoints, request validation, and API documentation', 'Environment configuration, secrets, and production settings', 'Docker images, containers, and reproducible deployments', 'Publish demos with Hugging Face Spaces and Render', 'Logging, error states, accessibility, and user feedback'] },
  { name: 'Cloud & MLOps', logo: 'googlecloud', topics: ['AWS and Azure fundamentals: compute, storage, identity, and regions', 'CI/CD basics: build, test, deploy, and environment separation', 'Version data, code, prompts, and model configuration', 'Monitoring latency, errors, token use, quality, and cost', 'Experiment traces and observability with LangSmith', 'Deployment checklists, rollback plans, and operational hygiene'] },
  { name: 'Capstone & Portfolio', logo: 'github', topics: ['Build three Gen AI apps: a chatbot, a cited RAG app, and an AI agent', 'Plan requirements, architecture, milestones, and evaluation criteria', 'Publish clean source code with README, setup steps, and screenshots', 'Create a polished GitHub portfolio and project demonstrations', 'Prepare a role-focused resume and explain project trade-offs', 'Practice technical interviews, communication, and job-search strategy'] }
];

const page = document.body.dataset.page;
document.body.classList.add('page-enter');
document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });

const heroCanvas = document.querySelector('#neural-canvas');
if (heroCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let scrollFrame = 0;
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      heroCanvas.style.transform = `translate3d(0, ${Math.min(window.scrollY * .12, 72)}px, 0)`;
      scrollFrame = 0;
    });
  }, { passive: true });
}

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('is-visible'));
}

const counters = document.querySelectorAll('[data-count]');
if (counters.length) {
  const countObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const node = entry.target;
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || '+';
    const duration = 1100;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      node.textContent = `${Math.round(target * (1 - (1 - progress) ** 3))}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(node);
  }), { threshold: .5 });
  counters.forEach(counter => countObserver.observe(counter));
}

document.querySelectorAll('[data-tilt]').forEach(card => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  card.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg) translateY(-2px)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

const roadmap = document.querySelector('#roadmap-list');
if (roadmap) {
  modules.forEach((module, index) => {
    const card = document.createElement('article');
    card.className = 'card module-card reveal';
    card.dataset.tilt = '';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-expanded', 'false');
    const logoContent = module.logo
      ? `<img src="https://cdn.simpleicons.org/${module.logo}/1d5b3e" alt="${module.name} logo" loading="lazy" onerror="this.hidden=true;this.parentElement.textContent='${module.logoText || 'AI'}'">`
      : `<span class="module-logo-text" aria-label="${module.name}">${module.logoText}</span>`;
    card.innerHTML = `
      <div class="module-top">
        <span class="module-logo">${logoContent}</span>
        <div><span class="module-number">MODULE ${String(index + 1).padStart(2, '0')}${module.free ? ' · FREE' : ''}</span><h3 class="module-title">${module.name}</h3></div>
        <span class="module-toggle" aria-hidden="true">+</span>
      </div>
      <p class="module-summary">${module.topics.slice(0, 3).join(' · ')}</p>
      <div class="module-details"><ul>${module.topics.map(topic => `<li>${topic}</li>`).join('')}</ul></div>`;
    const toggle = () => {
      const expanded = card.getAttribute('aria-expanded') === 'true';
      card.setAttribute('aria-expanded', String(!expanded));
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
    });
    roadmap.append(card);
  });
  roadmap.querySelectorAll('.reveal').forEach(element => {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: .08 });
      observer.observe(element);
    } else element.classList.add('is-visible');
  });
  const progress = document.querySelector('#reading-progress');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const message = [
      'Hello Mczeal Academy, I would like to enquire.',
      `Name: ${fields.get('name')}`,
      `Phone: ${fields.get('phone')}`,
      `Email: ${fields.get('email')}`,
      `Course: ${fields.get('course')}`,
      `Message: ${fields.get('message')}`
    ].join('\n');
    window.location.assign(`https://wa.me/917845127408?text=${encodeURIComponent(message)}`);
  });
}

const carousel = document.querySelector('.testimonial-track');
if (carousel) {
  const slides = [...carousel.children];
  let active = 0;
  const move = direction => {
    active = (active + direction + slides.length) % slides.length;
    carousel.style.transform = `translateX(-${active * 100}%)`;
  };
  document.querySelector('[data-carousel-prev]')?.addEventListener('click', () => move(-1));
  document.querySelector('[data-carousel-next]')?.addEventListener('click', () => move(1));
}

function downloadSyllabus() {
  const text = value => value.normalize('NFKD').replace(/[^\x20-\x7e]/g, ' ').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const lines = [
    { value: 'MCZEAL ACADEMY | GENERATIVE AI MASTERY PROGRAM', size: 17 },
    { value: 'Course fee: INR 4,500 | 18 modules | Three included FREE bonus modules', size: 10 },
    { value: '', size: 10 }
  ];
  modules.forEach((module, index) => {
    lines.push({ value: `MODULE ${String(index + 1).padStart(2, '0')}${module.free ? ' | FREE' : ''} - ${module.name}`, size: 12 });
    module.topics.forEach(topic => {
      const words = topic.split(/\s+/);
      let line = '-';
      words.forEach(word => {
        if (`${line} ${word}`.length > 86) {
          lines.push({ value: line, size: 9 });
          line = `  ${word}`;
        } else line += ` ${word}`;
      });
      lines.push({ value: line, size: 9 });
    });
    lines.push({ value: '', size: 9 });
  });

  const pageLines = [];
  let page = [];
  let y = 750;
  lines.forEach(line => {
    const height = line.size === 17 ? 26 : line.size === 12 ? 19 : 13;
    if (y - height < 48) {
      pageLines.push(page);
      page = [];
      y = 750;
    }
    page.push({ ...line, y });
    y -= height;
  });
  if (page.length) pageLines.push(page);

  const objects = [
    null,
    '<< /Type /Catalog /Pages 2 0 R >>',
    `<< /Type /Pages /Kids [${pageLines.map((_, index) => `${4 + index * 2} 0 R`).join(' ')}] /Count ${pageLines.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
  ];
  pageLines.forEach((pageContent, index) => {
    const pageId = 4 + index * 2;
    const contentId = pageId + 1;
    const commands = pageContent.map(line =>
      `BT /F1 ${line.size} Tf 1 0 0 1 50 ${line.y} Tm (${text(line.value)}) Tj ET`
    ).join('\n');
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${new TextEncoder().encode(commands).length} >>\nstream\n${commands}\nendstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let id = 1; id < objects.length; id++) {
    offsets[id] = new TextEncoder().encode(pdf).length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xrefOffset = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id++) pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mczeal-academy-generative-ai-syllabus.pdf';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', downloadSyllabus));
