export interface ProjectItem {
  id: string
  title: string
  version?: string
  status: 'In Produzione' | 'In Sviluppo' | 'Attivo' | 'Beta'
  statusColor: string
  category: 'desktop' | 'web' | 'automation' | 'infra'
  summary: string
  description: string
  techStack: string[]
  highlights: string[]
  detailsUrl?: string
}

export interface MetricItem {
  value: string
  label: string
  sublabel: string
}

export interface PillarItem {
  icon: string
  title: string
  subtitle: string
  description: string
  badges: string[]
}

export interface SkillCategory {
  title: string
  icon: string
  skills: { name: string; level: string; description: string }[]
}

export interface AiGuideItem {
  id: string
  title: string
  category: string
  summary: string
  tags: string[]
  url: string
}

export const PERSONAL_INFO = {
  name: 'Calogero Pitrone',
  brandName: 'CalosPit',
  role: 'Ingegnere Informatico & Sviluppatore Software',
  tagline: 'Sistemi Gestionali Dedicati, Automazione di Processi e Infrastrutture IT ad Alte Prestazioni',
  bio: "Laurea in Ingegneria Informatica all'Università di Palermo e oltre dieci anni di operatività sul campo. Progetto e sviluppo applicativi desktop e web su misura, automazioni per flussi contabili e documentali complessi, e amministro infrastrutture server Linux/Windows e storage S.M.A.R.T. con crittografia nativa DPAPI.",
  location: 'Agrigento / Sicilia / Italia',
  email: 'info@calospit.com',
  officialSite: 'https://www.calospit.com',
  github: 'https://github.com/calospit',
  status: 'Disponibile per consulenze e nuovi progetti dedicati',
}

export const METRICS: MetricItem[] = [
  { value: '10+', label: 'Anni sul Campo', sublabel: 'Esperienza ingegneristica reale' },
  { value: '18+', label: 'Sistemi Attivi', sublabel: 'Soluzioni software in produzione' },
  { value: '7', label: 'Sedi Sincronizzate', sublabel: 'Infrastruttura Eurolingue School' },
  { value: '1.2M+', label: 'File Gestiti', sublabel: 'Storage S.M.A.R.T. automatizzato' },
]

export const PILLARS: PillarItem[] = [
  {
    icon: 'target',
    title: 'Zero Dipendenze Inutili',
    subtitle: 'Software leggero, mirato ed eterno',
    description: 'Scrivo software pulito e mirato, progettato esclusivamente per risolvere il problema reale. Nessun abbonamento forzato, nessuna sovrastruttura lenta o framework instabile che si rompe al primo aggiornamento.',
    badges: ['No Vendor Lock-In', 'Zero Bloatware', 'Codice Nativo', 'Alta Efficienza'],
  },
  {
    icon: 'shield',
    title: 'Sicurezza & Privacy by Design',
    subtitle: 'Crittografia nativa e standard bancari',
    description: 'Crittografia nativa dei dati sensibili a livello di sistema operativo (Windows DPAPI, AES-256), piani di backup 3-2-1 pianificati e conformità rigorosa al GDPR e alla riservatezza aziendale.',
    badges: ['Windows DPAPI', 'AES-256 GCM', 'Backup 3-2-1', 'GDPR Compliant'],
  },
  {
    icon: 'handshake',
    title: 'Filo Diretto con l’Ingegnere',
    subtitle: 'Nessun call center, nessun filtro',
    description: 'Parli direttamente con chi analizza i requisiti, progetta l’architettura, scrive il codice, effettua i collaudi e garantisce il supporto evolutivo sul campo senza intermediari né ticket anonimi.',
    badges: ['Assistenza Dedicata', 'Feedback Rapido', 'Analisi Su Misura', 'Collaudo Continuo'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'buste-paga',
    title: 'Gestionale Buste Paga & CU',
    version: 'v4.0.1',
    status: 'In Produzione',
    statusColor: 'emerald',
    category: 'automation',
    summary: 'Parsing automatico del PDF cumulativo mensile con separazione per codice fiscale e consegna via email cifrata a docenti e collaboratori con un clic.',
    description: 'Software desktop sviluppato per risolvere un problema ricorrente: estrarre e separare con estrema precisione i singoli cedolini dal PDF cumulativo multi-pagina elaborato dal consulente del lavoro, crittografare ogni file con chiave univoca e recapitarlo tramite server SMTP cifrato TLS.',
    techStack: ['Python 3', 'PyPDF', 'Windows DPAPI', 'SMTP TLS', 'Tkinter/CustomTkinter'],
    highlights: [
      'Separazione e parsing istantaneo di documenti multipagina da centinaia di pagine',
      'Crittografia PDF personalizzata con password/CF protetto',
      'Spedizione asincrona via email con tracciamento ricezione e log dettagliato',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'school-multisede',
    title: 'Gestionale School Multi-Sede',
    version: 'Enterprise',
    status: 'In Produzione',
    statusColor: 'emerald',
    category: 'desktop',
    summary: 'Piattaforma centralizzata per le 7 sedi operative di Eurolingue School (Agrigento, Palermo, Caltanissetta, Favara, Ribera, Sciacca).',
    description: 'Sostituisce fogli di calcolo frammentati e disallineati con un database relazionale sincronizzato. Gestisce anagrafiche studenti, iscrizioni, corsi Cambridge/Trinity, orari didattici, registri presenze e fatturazione unificata.',
    techStack: ['Python', 'MySQL Cloud', 'Architettura Multi-Tenant', 'REST APIs', 'Role-based Access'],
    highlights: [
      'Sincronizzazione in tempo reale tra 7 sedi provinciali distaccate',
      'Gestione registri presenze, reportistica esami Cambridge e Trinity',
      'Permessi e ruoli granulari per segreterie, docenti e amministrazione centrale',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'social-buffer',
    title: 'Gestore Contenuti & Social Buffer',
    version: 'v2.2',
    status: 'Attivo',
    statusColor: 'sky',
    category: 'desktop',
    summary: 'Tool desktop per il marketing: verifica uscite programmate Buffer, archivio clip/grafiche e automazione copia immediata di testi e hashtag.',
    description: 'Applicativo desktop dedicato al team marketing: tiene traccia dello stato di pubblicazione dei post su Buffer, indicizza clip video e grafiche promozionali pronte all’uso e velocizza il workflow quotidiano con una Smart Clipboard automatica.',
    techStack: ['Python', 'Buffer Sync API', 'Smart Clipboard', 'JSON DB', 'Modern Dark UI'],
    highlights: [
      'Verifica immediata del buffer uscite con avvisi di copertura vuota',
      'Archivio locale sincronizzato di grafiche e formati verticali/orizzontali',
      'Copia con 1-click di caption pronte, hook e set di hashtag collaudati',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'adaptive-english-test',
    title: 'Adaptive English Entry Test',
    version: 'v1.4.0',
    status: 'In Produzione',
    statusColor: 'emerald',
    category: 'web',
    summary: 'Valutazione linguistica adattiva Cambridge con 80 quesiti, checkpoint a Q40, modulo Writing Task multi-tier e accesso rapido segreterie.',
    description: 'Piattaforma algoritmica di testing linguistico online che calibra dinamicamente la difficoltà delle domande in base alle risposte del candidato (da A1 a C2). Include checkpoint al 40° quesito per ottimizzare il tempo di somministrazione e modulo di composizione scritta.',
    techStack: ['Algoritmo Adattivo a Gradini', 'Dataset Cambridge 80 Q', 'PHP / MySQL', 'React / Vanilla JS', 'Writing Engine'],
    highlights: [
      'Motore adattivo che stima con precisione il livello QCER in metà del tempo standard',
      'Writing Task con correzione e feedback strutturato per i docenti madrelingua',
      'Report PDF generato istantaneamente per studenti e ufficio ammissioni',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'smart-drive-manager',
    title: 'Smart Drive Manager & Auto-Organizer',
    version: 'v0.8 Beta',
    status: 'Beta',
    statusColor: 'amber',
    category: 'infra',
    summary: 'Catalogazione e gestione storage 4TB con oltre 1,2M di file: telemetria preventiva S.M.A.R.T., bonifica residui e smistamento automatico via Inbox.',
    description: 'Utility autonoma a basso consumo di risorse per il monitoraggio continuativo di unità disco meccaniche e SSD. Interroga i sensori S.M.A.R.T. via WMI per prevenire guasti hardware imminenti, calcola checksum SHA-256 e de-duplica file ridondanti.',
    techStack: ['Node.js Nativo', 'S.M.A.R.T. WMI', 'SHA-256 Hashing', 'File System Watcher', 'Dark Dashboard'],
    highlights: [
      'Telemetria preventiva per prevenzione perdite dati su dischi critici',
      'Indicizzazione di 1.2+ milioni di file senza sovraccaricare la memoria RAM',
      'Cartella Inbox intelligente con auto-smistamento basato su estensione e metadata',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'mepa-automation-suite',
    title: 'MEPA & PA Document Automation Suite',
    version: 'v3.0',
    status: 'In Produzione',
    statusColor: 'emerald',
    category: 'automation',
    summary: 'Compilazione automatica e sincrona di 9 dichiarazioni di gara PA in formato Word (.docx), controllo formale CIG/CUP e deduplicazione ordini.',
    description: 'Suite di automazione documentale specifica per la Pubblica Amministrazione e il portale Acquisti in Rete PA (MEPA). Compila all’istante l’intero pacchetto di allegati, autocertificazioni e patti d’integrità, convalidando i codici CIG/CUP.',
    techStack: ['Python docx Engine', 'XML Parsing', 'Validatore CIG / CUP', 'GUI Standalone', 'Batch Runner'],
    highlights: [
      'Riduzione del tempo di compilazione gara da 2 ore a meno di 45 secondi',
      'Eliminazione degli errori manuali di trascrizione dati anagrafici e CIG/CUP',
      'Generazione conforme agli schemi legali richiesti dalle stazioni appaltanti',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'enjoy-fit-desk',
    title: 'Enjoy Fit Desk · Reception Palestra',
    version: 'v2.1',
    status: 'In Produzione',
    statusColor: 'emerald',
    category: 'desktop',
    summary: 'Gestionale reception per centri fitness: registro soci a 10 colonne senza scroll orizzontale, semaforo visite mediche/AICS e rinnovo rapido.',
    description: 'Software per il desk di accoglienza sviluppato con una UI densa ad alta ergonomia: visualizza tutte le informazioni critiche dell’iscritto su un’unica schermata, evidenziando le scadenze sanitarie ed assicurative con un semaforo cromatico immediato.',
    techStack: ['Python Desktop', 'SQLite Encrypted', 'Generatore Tessere Barcode', 'Receipt Printer ESC/POS'],
    highlights: [
      'Interfaccia ultra-veloce progettata per eliminare code al desk',
      'Controllo istantaneo validità certificato medico e affiliazione AICS',
      'Stampa termica rapida ricevute e sincronizzazione cassa',
    ],
    detailsUrl: 'https://www.calospit.com/soluzioni-realizzate/',
  },
  {
    id: 'calos-software-hub',
    title: 'Calos Software Hub (OTA Distribution)',
    version: 'Cloud Engine',
    status: 'In Produzione',
    statusColor: 'purple',
    category: 'infra',
    summary: 'Piattaforma proprietaria per distribuire, sincronizzare e aggiornare automaticamente via cloud tutte le applicazioni desktop dei clienti.',
    description: 'Infrastruttura proprietaria Over-The-Air (OTA) creata per gestire il ciclo di vita del software rilasciato: verifica versione all’avvio, scaricamento delta-update firmati crittograficamente e riavvio automatico con rollback di sicurezza in caso di anomalie.',
    techStack: ['Cloud Distribution', 'SHA-256 Signature Verification', 'Rollback Engine', 'AWS S3 / VPS CDN', 'Zero-Downtime'],
    highlights: [
      'Aggiornamenti automatici senza intervento tecnico sulla macchina cliente',
      'Integrità crittografica garantita con firme hash e canali HTTPS',
      'Dashboard telemetria per monitorare versioni attive e stato licenze',
    ],
    detailsUrl: 'https://www.calospit.com/hub/',
  },
]

export const WEB_PORTALS = [
  { name: 'Eurolingue School S.r.l.', tag: 'Istituzionale & Multi-Sede', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Spazio Integrale Olos', tag: 'Centro Olistico & Corsi', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Damarete Eurolingue', tag: 'Progetti Internazionali', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Gruppo Folkloristico Agrigento', tag: 'Cultura & Eventi', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Pitruzzella Impianti', tag: 'Aziendale & Servizi', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Secur Point S.r.l.', tag: 'Sicurezza & Impianti', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Heineken Le Vigne', tag: 'Food & Beverage', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'Emel S.r.l.', tag: 'Ingegneria & Costruzioni', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'B&B Antonio House', tag: 'Hospitality & Booking', url: 'https://www.calospit.com/soluzioni-realizzate/' },
  { name: 'LDG Service Eolico', tag: 'Energie Rinnovabili', url: 'https://www.calospit.com/soluzioni-realizzate/' },
]

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Sviluppo Software & Desktop',
    icon: 'code',
    skills: [
      { name: 'Python 3 (Tkinter, CustomTkinter, Qt)', level: 'Esperto', description: 'Applicativi grafici leggeri, senza dipendenze pesanti' },
      { name: 'Architetture Desktop & Packaging', level: 'Esperto', description: 'PyInstaller, Nuitka, standalone bundle portatili' },
      { name: 'C# / .NET / Node.js Backend', level: 'Avanzato', description: 'Servizi di background, telemetria e sincronizzazioni' },
      { name: 'Software OTA Distribution', level: 'Avanzato', description: 'Sistemi di aggiornamento automatico firmato' },
    ],
  },
  {
    title: 'Automazione & Document Intelligence',
    icon: 'cpu',
    skills: [
      { name: 'Parsing PDF & Splitting (PyPDF, pdfplumber)', level: 'Esperto', description: 'Estrazione dati puntuale, separazione cedolini e fatture' },
      { name: 'Automazione PA & MEPA (CIG/CUP, docx)', level: 'Esperto', description: 'Compilazione automatica gare e convenzioni' },
      { name: 'Batch Emailing Cifrato (SMTP TLS)', level: 'Esperto', description: 'Invio massivo personalizzato con credenziali sicure' },
      { name: 'Scripting & Worker di Background', level: 'Esperto', description: 'Eliminazione task manuali ripetitivi' },
    ],
  },
  {
    title: 'Sistemi, Reti & Sicurezza Dati',
    icon: 'server',
    skills: [
      { name: 'Server Linux & Windows Dedicated', level: 'Esperto', description: 'Configurazione cPanel, Apache, Nginx, firewall e log' },
      { name: 'Sicurezza & DPAPI Windows', level: 'Esperto', description: 'Crittografia hardware-bound per credenziali e chiavi' },
      { name: 'Storage NAS & Piani Backup 3-2-1', level: 'Avanzato', description: 'Politiche di conservazione e disaster recovery' },
      { name: 'Telemetria S.M.A.R.T. preventiva', level: 'Avanzato', description: 'Monitoraggio stato di salute dischi e sensori' },
    ],
  },
  {
    title: 'Web Engineering & Portali',
    icon: 'globe',
    skills: [
      { name: 'React, TypeScript, Tailwind CSS', level: 'Esperto', description: 'UI moderne, reattive, veloci e accessibili' },
      { name: 'GSAP, Lenis & Animation Physics', level: 'Esperto', description: 'Esperienze interattive fluide a 60/120 FPS' },
      { name: 'WordPress Custom Engineering', level: 'Esperto', description: 'Sviluppo temi e plugin in codice puro senza page builder' },
      { name: 'Database MySQL / SQLite / PostgreSQL', level: 'Esperto', description: 'Modellazione relazionale, indicizzazione, tuning' },
    ],
  },
  {
    title: 'Intelligenza Artificiale Applicata & Agenti',
    icon: 'sparkles',
    skills: [
      { name: 'Claude Code & AI Agent Pipelines', level: 'Avanzato', description: 'Automazione del workflow di sviluppo e testing' },
      { name: 'Integrazione LLM & Prompt Engineering', level: 'Avanzato', description: 'Sintesi documentale, classificazione ed estrazione dati' },
      { name: 'Eliminazione AI Slop & Vibe Coding Solido', level: 'Esperto', description: 'Codice robusto, verificato e privo di allucinazioni' },
      { name: 'Cybersecurity OSINT & Scansioni', level: 'Avanzato', description: 'Audit esposizione digitale e vulnerabilità' },
    ],
  },
]

export const AI_GUIDES: AiGuideItem[] = [
  {
    id: 'claude-code-tools',
    title: 'Come Potenziare Claude Code: I 5 Strumenti Essenziali',
    category: 'Developer Tools',
    summary: 'Guida approfondita per estendere Claude Code con router open-source, plugin di sicurezza e strumenti di ricerca.',
    tags: ['Claude Code', 'Terminal', 'CLI', 'Produttività'],
    url: 'https://www.calospit.com/guide-ai/',
  },
  {
    id: 'marketing-skills',
    title: 'Marketing Skills per Agenti AI: SEO, CRO e Copywriting',
    category: 'Agentic Workflows',
    summary: 'Come orchestrare agenti intelligenti per analizzare posizionamento, audit SEO on-page e ottimizzazione conversioni.',
    tags: ['Agenti AI', 'SEO', 'CRO', 'Automazione'],
    url: 'https://www.calospit.com/guide-ai/',
  },
  {
    id: 'vibe-coding-qualita',
    title: 'Come Eliminare l’Effetto "AI Slop" dal Tuo Codice',
    category: 'Best Practices',
    summary: 'I principi e le linee guida per programmare con l’AI mantenendo architetture solide, test rigorosi e zero codice spazzatura.',
    tags: ['Qualità Codice', 'Vibe Coding', 'Software Architecture'],
    url: 'https://www.calospit.com/guide-ai/',
  },
  {
    id: 'cybersecurity-osint',
    title: 'Verificare l’Esposizione Digitale con Strumenti OSINT',
    category: 'Cybersecurity',
    summary: 'Mappatura della superficie di attacco, controllo delle credenziali trapelate e audit di sicurezza preventivo.',
    tags: ['OSINT', 'Sicurezza', 'Privacy', 'Audit'],
    url: 'https://www.calospit.com/guide-ai/',
  },
]


export interface FormItem {
  id: string
  title: string
  category: 'Registrazione Eventi' | 'Test & Valutazione' | 'Amministrazione' | 'Feedback'
  responsesCount: number
  connectedSheet: string
  status: 'Attivo' | 'Completato'
  lastResponse: string
}

export interface GoogleAccountData {
  id: string
  email: string
  role: string
  totalForms: number
  totalResponses: number
  sheetsLinked: number
  forms: FormItem[]
}

export const GOOGLE_HUB_DATA: GoogleAccountData[] = [
  {
    id: 'acc-main',
    email: 'contact@example.com',
    role: 'Account Master (7 Sedi Didattiche)',
    totalForms: 24,
    totalResponses: 1840,
    sheetsLinked: 24,
    forms: [
      {
        id: 'f-1',
        title: 'Iscrizioni Corsi Cambridge & Trinity 2026/2027',
        category: 'Registrazione Eventi',
        responsesCount: 542,
        connectedSheet: 'Iscrizioni_Generali_2026_Live.xlsx',
        status: 'Attivo',
        lastResponse: '12 minuti fa'
      },
      {
        id: 'f-2',
        title: 'Entry Placement Test Linguistico (A1 - C2)',
        category: 'Test & Valutazione',
        responsesCount: 789,
        connectedSheet: 'Placement_Results_Scored.xlsx',
        status: 'Attivo',
        lastResponse: '34 minuti fa'
      },
      {
        id: 'f-3',
        title: 'Rilevazione Fabbisogno Orario Docenti',
        category: 'Amministrazione',
        responsesCount: 126,
        connectedSheet: 'Docenti_Disponibilita_Sedi.xlsx',
        status: 'Attivo',
        lastResponse: '2 ore fa'
      },
      {
        id: 'f-4',
        title: 'Questionario di Gradimento Fine Semestre',
        category: 'Feedback',
        responsesCount: 383,
        connectedSheet: 'Customer_Satisfaction_KPI.xlsx',
        status: 'Attivo',
        lastResponse: 'Ieri'
      }
    ]
  },
  {
    id: 'acc-events',
    email: 'contact@example.com',
    role: 'Account Eventi, Workshop & Open Day',
    totalForms: 12,
    totalResponses: 920,
    sheetsLinked: 12,
    forms: [
      {
        id: 'f-5',
        title: 'Prenotazione Open Day Agrigento & Palermo',
        category: 'Registrazione Eventi',
        responsesCount: 310,
        connectedSheet: 'OpenDay_Presenze_Desk.xlsx',
        status: 'Attivo',
        lastResponse: '18 minuti fa'
      },
      {
        id: 'f-6',
        title: 'Workshop Metodologico Trinity per Scuole',
        category: 'Registrazione Eventi',
        responsesCount: 145,
        connectedSheet: 'Workshop_Scuole_Accreditate.xlsx',
        status: 'Attivo',
        lastResponse: '1 ora fa'
      },
      {
        id: 'f-7',
        title: 'Feedback Partecipanti Seminario Didattico',
        category: 'Feedback',
        responsesCount: 465,
        connectedSheet: 'Feedback_Seminari_2026.xlsx',
        status: 'Completato',
        lastResponse: '3 giorni fa'
      }
    ]
  },
  {
    id: 'acc-testing',
    email: 'contact@example.com',
    role: 'Account Esami & Valutazioni Cambridge',
    totalForms: 8,
    totalResponses: 615,
    sheetsLinked: 8,
    forms: [
      {
        id: 'f-8',
        title: 'Conferma Sessione Esami Cambridge B2/C1',
        category: 'Test & Valutazione',
        responsesCount: 284,
        connectedSheet: 'Cambridge_Session_Candidati.xlsx',
        status: 'Attivo',
        lastResponse: '45 minuti fa'
      },
      {
        id: 'f-9',
        title: 'Speaking Mock Test Schedule Booking',
        category: 'Test & Valutazione',
        responsesCount: 198,
        connectedSheet: 'Speaking_Calendar_Slots.xlsx',
        status: 'Attivo',
        lastResponse: '3 ore fa'
      },
      {
        id: 'f-10',
        title: 'Richiesta Ritiro Certificati & Spedizioni',
        category: 'Amministrazione',
        responsesCount: 133,
        connectedSheet: 'Spedizioni_Attestati_Ufficiali.xlsx',
        status: 'Attivo',
        lastResponse: 'Ieri'
      }
    ]
  }
]
