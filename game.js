const API_BASE = "/api";
const QUESTIONS_PER_LEVEL = 5;

const LEVELS = {
  1: { difficulty: "easy",   fallSpeed: 0.10, label: "Perimeter Check" },
  2: { difficulty: "easy",   fallSpeed: 0.10, label: "Port Scan" },
  3: { difficulty: "medium", fallSpeed: 0.12, label: "Packet Storm" },
  4: { difficulty: "medium", fallSpeed: 0.12, label: "Intrusion Wave" },
  5: { difficulty: "hard",   fallSpeed: 0.12, label: "Zero Day" },
  6: { difficulty: "medium", fallSpeed: 0.13, label: "Cyber Recon" },
  7: { difficulty: "hard",   fallSpeed: 0.14, label: "Malware Defense" },
  8: { difficulty: "hard",   fallSpeed: 0.14, label: "Crypto Shield" },
  9: { difficulty: "expert", fallSpeed: 0.15, label: "APT Threat" },
  10: { difficulty: "master", fallSpeed: 0.16, label: "Quantum Breach" },
};
const MAX_LEVEL = 10;


const UNLOCK_KEY_PREFIX = "firewall_unlocked_level";

function getCurrentProgressKey()
{
  const who = auth.user ? `user_${auth.user.id}` : "guest";
  return UNLOCK_KEY_PREFIX + who;
}

function getUnlockedLevel() {
  return parseInt(localStorage.getItem(getCurrentProgressKey()), 10) || 1;
}

function setUnlockedLevel(level) {
  const current = getUnlockedLevel();
  if (level > current) localStorage.setItem(getCurrentProgressKey(), level);
}

function renderLevelLocks() {
  const unlocked = getUnlockedLevel();
  document.querySelectorAll("#level-grid .level-card").forEach((card) => {
    const lvl = parseInt(card.dataset.level, 10);
    const isLocked = lvl > unlocked;
    card.classList.toggle("locked", isLocked);
    card.style.opacity = isLocked ? "0.4" : "";
    card.style.pointerEvents = isLocked ? "none" : "";
    card.style.filter = isLocked ? "grayscale(1)" : "";
  });
}
const sfx = {
  correct: document.getElementById("sfx-correct"),
  wrong: document.getElementById("sfx-wrong"),
  levelClear: document.getElementById("sfx-levelclear"),
  gameOver: document.getElementById("sfx-gameover"),
};

function playSfx(audioEl) {
  audioEl.currentTime = 0;
  audioEl.play().catch(() => {});
}
const els = {
  splash: document.getElementById("splash-screen"),
  title: document.getElementById("title-screen"),
  home: document.getElementById("home-screen"),
  levelSelect: document.getElementById("level-select-screen"),
  leaderboard: document.getElementById("leaderboard-screen"),
  howto:document.getElementById("howto-screen"),
  game: document.getElementById("game-screen"),
  levelClear: document.getElementById("levelclear-screen"),
  gameover: document.getElementById("gameover-screen"),
  playerName: document.getElementById("player-name"),
  playBtn: document.getElementById("play-btn"),
  leaderboardBtn: document.getElementById("leaderboard-btn"),
  leaderboardBackBtn: document.getElementById("leaderboard-back-btn"),
  howtoBtn:document.getElementById("howto-btn"),
  howtoBackBtn:document.getElementById("howto-back-btn"),
  leaderboardList: document.getElementById("leaderboard-list"),
  levelBackBtn: document.getElementById("level-back-btn"),
  levelGrid: document.getElementById("level-grid"),
  levelValue: document.getElementById("level-value"),
  scoreValue: document.getElementById("score-value"),
  integrityFill: document.getElementById("integrity-fill"),
  questionText: document.getElementById("question-text"),
  playField: document.getElementById("play-field"),
  firewallLine: document.getElementById("firewall-line"),
  turret: document.getElementById("turret"),
  turretBarrel: document.getElementById("turret-barrel"),
  levelClearHeading: document.getElementById("levelclear-heading"),
  levelClearScore: document.getElementById("levelclear-score"),
  levelClearSubmitBtn:document.getElementById("levelclear-submit-btn"),
  nextLevelBtn: document.getElementById("next-level-btn"),
  levelClearMenuBtn: document.getElementById("levelclear-menu-btn"),
  gameoverHeading: document.getElementById("gameover-heading"),
  finalScore: document.getElementById("final-score"),
  submitScoreBtn: document.getElementById("submit-score-btn"),
  retryBtn: document.getElementById("retry-btn"),
  gameoverMenuBtn: document.getElementById("gameover-menu-btn"),
  login: document.getElementById("login-screen"),
  admin: document.getElementById("admin-screen"),
  loginForm: document.getElementById("login-form"),
  loginHeading: document.getElementById("login-heading"),
  loginUsername: document.getElementById("login-username"),
  loginPassword: document.getElementById("login-password"),
  authSubmitBtn: document.getElementById("auth-submit-btn"),
  authToggleBtn: document.getElementById("auth-toggle-btn"),
  authToggleText: document.getElementById("auth-toggle-text"),
  authError: document.getElementById("auth-error"),
  guestBtn: document.getElementById("guest-btn"),
  homeLogoutBtn: document.getElementById("home-logout-btn"),
  adminLogoutBtn: document.getElementById("admin-logout-btn"),
  adminTableBody: document.getElementById("admin-table-body"),
  usernameField: document.getElementById("username-field"),
  loginIdentifier: document.getElementById("login-identifier"),
  identifierLabel: document.getElementById("identifier-label"),
  identifierTypeField: document.getElementById("identifier-type"),
  toggleEmailBtn: document.getElementById("toggle-email-btn"),
  togglePhoneBtn: document.getElementById("toggle-phone-btn"),
  forgot: document.getElementById("forgot-screen"),
  forgotPasswordBtn: document.getElementById("forgot-password-btn"),
  forgotForm: document.getElementById("forgotform"),
  forgotIdentifier: document.getElementById("forgot-identifier"),
  forgotIdentifierLabel: document.getElementById("forgot-identifier-label"),
  forgotToggleEmailBtn: document.getElementById("forgot-toggle-email-btn"),
  forgotTogglePhoneBtn: document.getElementById("forgot-toggle-phone-btn"),
  forgotNewPassword: document.getElementById("forgot-new-password"),
  forgotConfirmPassword: document.getElementById("forgot-confirm-password"),
  forgotError: document.getElementById("forgot-error"),
  forgotSuccess: document.getElementById("forgot-success"),
  forgotBackBtn: document.getElementById("forgot-back-btn"),
  forgotSubmitBtn: document.getElementById("forgot-submit-btn"),
  timerValue: document.getElementById("timer-value"),
  timerValue: document.getElementById("timer-value"),
  livesValue: document.getElementById("lives-value"),
  answerFeedback: document.getElementById("answer-feedback"),
  feedbackBadge: document.getElementById("feedback-badge"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackAnswerBox: document.getElementById("feedback-answer-box"),
  feedbackAnswerText: document.getElementById("feedback-answer-text"),
};



const state = {
  playerName: "anon",
  level: 1,
  questions: [],
  questionIndex: 0,
  correctCount: 0,
  score: 0,
  integrity: 100,
  maxIntegrity: 100,
  lives: 3,
  maxLives: 3,
  timer: 10,
  timerInterval: null,
  timerPaused: false,
  feedbackActive: false,
  bubbles: [],
  running: false,
  rafId: null,
  fallSpeed: 0.35,
};

const auth={
  user: null,
  mode:"login",
  identifierType: "email",
};

function showScreen(name) { 
  [els.splash, els.title, els.login,els.forgot,els.home, els.levelSelect, els.leaderboard,els.howto,els.admin,els.game, els.levelClear, els.gameover]
    .forEach((s) => s.classList.add("hidden"));
  name.classList.remove("hidden");
}

function bootSequence() {
  showScreen(els.splash);
  setTimeout(() => {
    showScreen(els.title);
    setTimeout(() => {
      showScreen(els.login);
    }, 1400);
  }, 1300);
}
els.splash.addEventListener("click", () => showScreen(els.login));

const FALLBACK_QUESTIONS_BY_LEVEL = {
  1:[
    {question: "What does VPN stand for?", answers: [
     { text: "Virtual Private Network", correct: true },
     { text: "Verified Public Node", correct: false },
     { text: "Virtual Protocol Node", correct: false },
     { text: "Variable Packet Network", correct: false },
  ]},
  { question: "What does a firewall primarily do?", answers: [
    { text: "Filters incoming and outgoing traffic", correct: true },
    { text: "Compresses files for storage", correct: false },
    { text: "Speeds up internet connections", correct: false },
    { text: "Backs up data automatically", correct: false },
  ]},
  { question: "What is phishing?", answers: [
    { text: "Tricking someone into revealing sensitive info", correct: true },
    { text: "Overloading a server with traffic", correct: false },
    { text: "Intercepting packets on a LAN", correct: false },
    { text: "Bypassing firewall rules", correct: false },
  ]},
  { question: "What does IP stand for?", answers: [
      { text: "Internet Protocol", correct: true },
      { text: "Internal Packet", correct: false },
      { text: "Interface Path", correct: false },
      { text: "Indexed Proxy", correct: false },
    ]},
    { question: "What does DDoS stand for?", answers: [
      { text: "Distributed Denial of Service", correct: true },
      { text: "Direct Data over Sockets", correct: false },
      { text: "Delayed Delivery of Service", correct: false },
      { text: "Dynamic Domain Server", correct: false },
    ]},
  ],
  2: [
    { question: "What does DNS stand for?", answers: [
      { text: "Domain Name System", correct: true },
      { text: "Direct Network Server", correct: false },
      { text: "Data Node Sync", correct: false },
      { text: "Domain Network Security", correct: false },
    ]},
    { question: "What is malware short for?", answers: [
      { text: "Malicious software", correct: true },
      { text: "Managed local ware", correct: false },
      { text: "Mainframe alert ware", correct: false },
      { text: "Multi-layer archive", correct: false },
    ]},
    { question: "What is two-factor authentication (2FA)?", answers: [
      { text: "Verifying identity with two different proof methods", correct: true },
      { text: "Using two passwords for the same account", correct: false },
      { text: "Encrypting data twice", correct: false },
      { text: "Logging in from two devices at once", correct: false },
    ]},
    { question: "What does URL stand for?", answers: [
      { text: "Uniform Resource Locator", correct: true },
      { text: "Universal Router Link", correct: false },
      { text: "User Redirect Log", correct: false },
      { text: "Unified Retrieval Layer", correct: false },
    ]},
    { question: "What is a strong password practice?", answers: [
      { text: "Using a mix of letters, numbers, and symbols", correct: true },
      { text: "Using your birthdate", correct: false },
      { text: "Reusing the same password everywhere", correct: false },
      { text: "Using only lowercase letters", correct: false },
    ]},
  ],
  3: [
    { question: "Which port does HTTPS use by default?", answers: [
      { text: "443", correct: true },
      { text: "80", correct: false },
      { text: "21", correct: false },
      { text: "25", correct: false },
    ]},
    { question: "What does SQL injection exploit?", answers: [
      { text: "Unsanitized user input in database queries", correct: true },
      { text: "Weak Wi-Fi encryption", correct: false },
      { text: "Outdated browser cache", correct: false },
      { text: "DNS record spoofing", correct: false },
    ]},
    { question: "What does SSL/TLS primarily provide?", answers: [
      { text: "Encrypted communication between client and server", correct: true },
      { text: "Faster DNS resolution", correct: false },
      { text: "Load balancing across servers", correct: false },
      { text: "Automatic firewall configuration", correct: false },
    ]},
    { question: "What is a brute force attack?", answers: [
      { text: "Trying many password combinations until one works", correct: true },
      { text: "Flooding a server with fake DNS requests", correct: false },
      { text: "Exploiting a buffer overflow", correct: false },
      { text: "Cloning a MAC address", correct: false },
    ]},
    { question: "What does a VPN primarily do?", answers: [
      { text: "Creates an encrypted tunnel over a public network", correct: true },
      { text: "Blocks all incoming traffic", correct: false },
      { text: "Caches website content locally", correct: false },
      { text: "Translates domain names to IPs", correct: false },
    ]},
  ],
  4: [
    { question: "What is a port scan used for?", answers: [
      { text: "Finding open ports on a system", correct: true },
      { text: "Speeding up downloads", correct: false },
      { text: "Compressing files", correct: false },
      { text: "Encrypting messages", correct: false },
    ]},
    { question: "What does NAT stand for?", answers: [
      { text: "Network Address Translation", correct: true },
      { text: "Node Access Ticket", correct: false },
      { text: "Network Authentication Token", correct: false },
      { text: "Native Address Table", correct: false },
    ]},
    { question: "What is a botnet?", answers: [
      { text: "A network of compromised devices controlled remotely", correct: true },
      { text: "A backup server cluster", correct: false },
      { text: "A type of load balancer", correct: false },
      { text: "An automated firewall script", correct: false },
    ]},
    { question: "What does a proxy server do?", answers: [
      { text: "Acts as an intermediary between client and server requests", correct: true },
      { text: "Encrypts hard drive contents", correct: false },
      { text: "Speeds up CPU processing", correct: false },
      { text: "Manages database backups", correct: false },
    ]},
    { question: "What is social engineering in a security context?", answers: [
      { text: "Manipulating people into giving up confidential info", correct: true },
      { text: "Designing user-friendly software", correct: false },
      { text: "Building online communities", correct: false },
      { text: "Automating network configuration", correct: false },
    ]},
  ],
  5: [
    { question: "What is a zero-day vulnerability?", answers: [
      { text: "A flaw unknown to the vendor with no patch yet", correct: true },
      { text: "An attack that happens exactly at midnight", correct: false },
      { text: "A virus that deletes itself after one day", correct: false },
      { text: "A firewall rule with zero exceptions", correct: false },
    ]},
    { question: "What does a man-in-the-middle attack do?", answers: [
      { text: "Secretly intercepts and relays communication between two parties", correct: true },
      { text: "Overloads a server with traffic", correct: false },
      { text: "Guesses passwords by brute force", correct: false },
      { text: "Spoofs a DNS record", correct: false },
    ]},
    { question: "What is privilege escalation?", answers: [
      { text: "Gaining higher access rights than intended", correct: true },
      { text: "Upgrading server hardware", correct: false },
      { text: "Renewing an SSL certificate", correct: false },
      { text: "Increasing bandwidth limits", correct: false },
    ]},
    { question: "What does a buffer overflow attack exploit?", answers: [
      { text: "Writing more data to memory than it can hold", correct: true },
      { text: "A weak Wi-Fi password", correct: false },
      { text: "An expired SSL certificate", correct: false },
      { text: "A misconfigured DNS record", correct: false },
    ]},
    { question: "What is a rootkit designed to do?", answers: [
      { text: "Hide malicious access deep in a system, evading detection", correct: true },
      { text: "Speed up boot time", correct: false },
      { text: "Manage user permissions", correct: false },
      { text: "Encrypt outgoing emails", correct: false },
    ]},
  ],
  6: [
    { question: "What is the primary function of an Intrusion Detection System (IDS)?", answers: [
      { text: "Monitor traffic and alert on suspicious activity", correct: true },
      { text: "Physically lock server room doors", correct: false },
      { text: "Increase broadband upload speed", correct: false },
      { text: "Format corrupted hard drives", correct: false },
    ]},
    { question: "Which protocol securely transfers files between computers over SSH?", answers: [
      { text: "SFTP (Port 22)", correct: true },
      { text: "HTTP (Port 80)", correct: false },
      { text: "Telnet (Port 23)", correct: false },
      { text: "SNMP (Port 161)", correct: false },
    ]},
    { question: "What type of attack involves redirecting website traffic via DNS cache poisoning?", answers: [
      { text: "Pharming", correct: true },
      { text: "Keylogging", correct: false },
      { text: "Vishing", correct: false },
      { text: "Dumpster diving", correct: false },
    ]},
    { question: "What does the principle of 'Least Privilege' require?", answers: [
      { text: "Grant only permissions strictly required for a user's task", correct: true },
      { text: "Give every developer full root admin rights", correct: false },
      { text: "Disable passwords for internal employees", correct: false },
      { text: "Restrict computer access to business hours only", correct: false },
    ]},
    { question: "Which cryptographic algorithm produces a 256-bit fixed-length hash?", answers: [
      { text: "SHA-256", correct: true },
      { text: "Base64", correct: false },
      { text: "ROT13", correct: false },
      { text: "ASCII-8", correct: false },
    ]},
  ],
  7: [
    { question: "What vulnerability occurs when an attacker executes malicious JavaScript in a user's browser?", answers: [
      { text: "Cross-Site Scripting (XSS)", correct: true },
      { text: "SYN flood attack", correct: false },
      { text: "ARP spoofing", correct: false },
      { text: "Cache miss", correct: false },
    ]},
    { question: "What does a Cross-Site Request Forgery (CSRF) token protect against?", answers: [
      { text: "Unauthorized actions submitted on behalf of an authenticated user", correct: true },
      { text: "DDoS packet floods on port 53", correct: false },
      { text: "Physical server hardware theft", correct: false },
      { text: "Hard drive partition corruption", correct: false },
    ]},
    { question: "Why are salted password hashes more secure than plain MD5 hashes?", answers: [
      { text: "Defends against precomputed rainbow table attacks", correct: true },
      { text: "Shortens the password length automatically", correct: false },
      { text: "Allows passwords to be recovered in plain text", correct: false },
      { text: "Speeds up database read queries", correct: false },
    ]},
    { question: "What security header instructs browsers to strictly communicate over HTTPS only?", answers: [
      { text: "Strict-Transport-Security (HSTS)", correct: true },
      { text: "X-Frame-Options", correct: false },
      { text: "Cache-Control", correct: false },
      { text: "Access-Control-Allow-Origin", correct: false },
    ]},
    { question: "Which technique is most effective at preventing SQL Injection?", answers: [
      { text: "Parameterized queries and prepared statements", correct: true },
      { text: "Client-side character count check", correct: false },
      { text: "Converting all database queries to uppercase", correct: false },
      { text: "Storing database passwords in browser cookies", correct: false },
    ]},
  ],
  8: [
    { question: "In asymmetric cryptography (Public Key Infrastructure), which key is kept confidential?", answers: [
      { text: "Private Key", correct: true },
      { text: "Public Key", correct: false },
      { text: "Session Ticket", correct: false },
      { text: "Certificate Authority Root", correct: false },
    ]},
    { question: "What does a Digital Certificate primarily verify?", answers: [
      { text: "Ownership and authenticity of a public encryption key", correct: true },
      { text: "Bandwidth speed of the server network adapter", correct: false },
      { text: "Total number of visitors on a website", correct: false },
      { text: "Accuracy of database records", correct: false },
    ]},
    { question: "What is the primary network defense against ARP Poisoning on a LAN?", answers: [
      { text: "Dynamic ARP Inspection (DAI) and static ARP tables", correct: true },
      { text: "Clearing the browser cache regularly", correct: false },
      { text: "Using longer passwords on user email", correct: false },
      { text: "Disabling computer Bluetooth", correct: false },
    ]},
    { question: "Which authentication protocol uses ticket-granting tickets (TGT) to verify identity?", answers: [
      { text: "Kerberos", correct: true },
      { text: "FTP", correct: false },
      { text: "SMTP", correct: false },
      { text: "POP3", correct: false },
    ]},
    { question: "What is a 'Honeypot' in cyber defense terminology?", answers: [
      { text: "A decoy system set up to lure and monitor attackers", correct: true },
      { text: "A tool that cracks Wi-Fi passwords", correct: false },
      { text: "A cloud storage backup container", correct: false },
      { text: "A virus that corrupts registry keys", correct: false },
    ]},
  ],
  9: [
    { question: "What is Ransomware primarily designed to do to a victim's files?", answers: [
      { text: "Encrypt files and demand payment for the decryption key", correct: true },
      { text: "Overclock the CPU until hardware burns out", correct: false },
      { text: "Send promotional spam emails from contacts", correct: false },
      { text: "Permanently increase screen brightness", correct: false },
    ]},
    { question: "What does a Reverse Shell allow a remote attacker to do?", answers: [
      { text: "Execute shell commands on a target by initiating a connection back to the attacker", correct: true },
      { text: "Decrypt router Wi-Fi signals in passive mode", correct: false },
      { text: "Format the client monitor display", correct: false },
      { text: "Synchronize system clock with NTP", correct: false },
    ]},
    { question: "Which enterprise tool collects and correlates real-time security event logs?", answers: [
      { text: "SIEM (Security Information and Event Management)", correct: true },
      { text: "Simple Internet Email Monitoring", correct: false },
      { text: "Standard IP Encryption Module", correct: false },
      { text: "Synchronized Internal Ethernet Map", correct: false },
    ]},
    { question: "What is 'Typosquatting' in social engineering attacks?", answers: [
      { text: "Registering misspelled domain names to trick users into visiting fake sites", correct: true },
      { text: "Injecting keyloggers into mechanical keyboards", correct: false },
      { text: "Sending malicious faxes to corporate offices", correct: false },
      { text: "Stealing credentials via shoulder surfing", correct: false },
    ]},
    { question: "In network traffic analysis, what does a sudden flood of TCP SYN packets without ACKs indicate?", answers: [
      { text: "SYN Flood DoS attack exhausting connection backlog", correct: true },
      { text: "Normal high-speed video streaming", correct: false },
      { text: "Successful TLS handshake completion", correct: false },
      { text: "Automated DNS record replication", correct: false },
    ]},
  ],
  10: [
    { question: "What is the core philosophical rule of a 'Zero Trust' security architecture?", answers: [
      { text: "Never trust, always verify every request regardless of location", correct: true },
      { text: "Trust all traffic that originates inside the corporate firewall", correct: false },
      { text: "Disable all firewall logs to prevent storage exhaustion", correct: false },
      { text: "Allow unauthenticated access for internal network printers", correct: false },
    ]},
    { question: "What does an Air-Gapped system refer to in critical infrastructure defense?", answers: [
      { text: "A computer network physically isolated from all external networks and internet", correct: true },
      { text: "A laptop cooled entirely by ambient airflow", correct: false },
      { text: "A cloud server with automated load balancing", correct: false },
      { text: "A wireless mesh network operating on 5 GHz", correct: false },
    ]},
    { question: "What type of attack vector manipulates DNS queries to covertly exfiltrate stolen data?", answers: [
      { text: "DNS Tunneling", correct: true },
      { text: "Ping of Death", correct: false },
      { text: "Smurf attack", correct: false },
      { text: "Land attack", correct: false },
    ]},
    { question: "What is a 'Replay Attack' and how is it typically mitigated?", answers: [
      { text: "Re-transmitting valid data packets; prevented using cryptographic nonces and timestamps", correct: true },
      { text: "Overwriting BIOS firmware; prevented using thermal paste", correct: false },
      { text: "Looping audio recordings; prevented using headphones", correct: false },
      { text: "Sending duplicate emails; prevented using spam filters", correct: false },
    ]},
    { question: "What does 'Defense-in-Depth' mean in cybersecurity strategy?", answers: [
      { text: "Implementing multiple layers of security controls across the entire system", correct: true },
      { text: "Relying exclusively on a single perimeter firewall", correct: false },
      { text: "Hiding database passwords inside compiled source code", correct: false },
      { text: "Assigning root privileges to backup administrators", correct: false },
    ]},
  ],
};
function setIdentifierType(type, clearValue = false) {
  auth.identifierType = type;
  if (els.identifierTypeField) {
    els.identifierTypeField.value = type;
  }

  if (type === "email") {
    els.identifierLabel.textContent = "Email";
    els.loginIdentifier.type = "text";
    els.loginIdentifier.autocomplete = "email";
    els.loginIdentifier.placeholder = "agent@firewall.net";
    els.toggleEmailBtn.classList.add("active");
    els.togglePhoneBtn.classList.remove("active");
  } else {
    els.identifierLabel.textContent = "Phone number";
    els.loginIdentifier.type = "tel";
    els.loginIdentifier.autocomplete = "tel";
    els.loginIdentifier.placeholder = "+1 555 123 4567";
    els.togglePhoneBtn.classList.add("active");
    els.toggleEmailBtn.classList.remove("active");
  }
  if (clearValue) {
    els.loginIdentifier.value = "";
  }
  hideAuthError();
}
els.toggleEmailBtn.addEventListener("click", () => setIdentifierType("email", false));
els.togglePhoneBtn.addEventListener("click", () => setIdentifierType("phone", false));

els.loginIdentifier.addEventListener("input", () => {
  const val = els.loginIdentifier.value.trim();
  if (val.includes("@") && auth.identifierType !== "email") {
    setIdentifierType("email", false);
  } else if (!val.includes("@") && /^[0-9+\s()-]+$/.test(val) && val.length >= 3 && auth.identifierType !== "phone") {
    setIdentifierType("phone", false);
  }
});

function setAuthMode(mode) {
  auth.mode = mode;
  hideAuthError();
  const isRegister = mode === "register";
  els.usernameField.classList.toggle("hidden", !isRegister);
  els.loginUsername.required = isRegister;
  els.forgotPasswordBtn.classList.toggle("hidden", isRegister);

  const authCard = document.getElementById("auth-card-container");
  if (authCard) {
    authCard.classList.toggle("register-mode", isRegister);
  }

  if (mode === "login") {
    els.loginHeading.textContent = "DEFENDER LOGIN";
    els.authSubmitBtn.textContent = "LOG IN";
    els.authToggleText.textContent = "No account?";
    els.authToggleBtn.textContent = "Register";
    els.loginPassword.autocomplete = "current-password";
  } else {
    els.loginHeading.textContent = "CREATE ACCOUNT";
    els.authSubmitBtn.textContent = "REGISTER";
    els.authToggleText.textContent = "Already have an account?";
    els.authToggleBtn.textContent = "Log in";
    els.loginPassword.autocomplete = "new-password";
  }
}

function showAuthError(msg) {
  els.authError.textContent = msg;
  els.authError.classList.remove("hidden");
}
function hideAuthError() {
  els.authError.classList.add("hidden");
}

els.authToggleBtn.addEventListener("click", () => {
  setAuthMode(auth.mode === "login" ? "register" : "login");
});

const overlayRegBtn = document.getElementById("overlay-register-btn");
const overlayLoginBtn = document.getElementById("overlay-login-btn");
if (overlayRegBtn) {
  overlayRegBtn.addEventListener("click", () => setAuthMode("register"));
}
if (overlayLoginBtn) {
  overlayLoginBtn.addEventListener("click", () => setAuthMode("login"));
}

els.loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAuthError();
  const isRegister = auth.mode === "register";
  const identifier = els.loginIdentifier.value.trim();
  const password = els.loginPassword.value;
  const username = els.loginUsername.value.trim();

  if (!identifier || !password) return;
  if (isRegister && !username) return;

  let identifierType = auth.identifierType;
  if (identifier.includes("@")) {
    identifierType = "email";
  } else if (/^[0-9+\s()-]+$/.test(identifier)) {
    identifierType = "phone";
  }

  const endpoint = isRegister ? "register" : "login";
  const body = isRegister
    ? { username, identifier_type: identifierType, identifier, password }
    : { identifier_type: identifierType, identifier, password };

  els.authSubmitBtn.disabled = true;
  try {
    const res = await fetch(`${API_BASE}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      showAuthError(data.error || "Something went wrong.");
      return;
    }
    onAuthSuccess(data);
  } catch (err) {
    console.warn("Auth request failed:", err);
    showAuthError("Can't reach the server. Is the backend running?");
  } finally {
    els.authSubmitBtn.disabled = false;
  }
});

els.guestBtn.addEventListener("click", () => {
  localStorage.removeItem(UNLOCK_KEY_PREFIX + "guest");
  auth.user = null;
  els.homeLogoutBtn.classList.add("hidden");
  els.playerName.disabled = false;
  els.playerName.value = "";
  showScreen(els.home);
});

function onAuthSuccess(user) {
  auth.user = user;
  els.loginUsername.value = "";
  els.loginPassword.value = "";

  if (user.role === "admin") {
    openAdminDashboard();
  } else {
    state.playerName = user.username;
    els.playerName.value = user.username;
    els.playerName.disabled = true;
    els.homeLogoutBtn.classList.remove("hidden");
    showScreen(els.home);
  }
}

async function logout() {
  try {
    await fetch(`${API_BASE}/logout`, { method: "POST", credentials: "include" });
  } catch (err) {
    console.warn("Logout request failed:", err);
  }

  auth.user = null;
  els.playerName.disabled = false;
  els.homeLogoutBtn.classList.add("hidden");
  setAuthMode("login");
  showScreen(els.login);
}

els.homeLogoutBtn.addEventListener("click", logout);
els.adminLogoutBtn.addEventListener("click", logout);

async function openAdminDashboard() {
  showScreen(els.admin);
  els.adminTableBody.innerHTML = `<tr><td colspan="5">Loading...</td></tr>`;
  try {
    const res = await fetch(`${API_BASE}/admin/users`, { credentials: "include" });
    if (!res.ok) throw new Error("admin fetch failed");
    const rows = await res.json();
    if (rows.length === 0) {
      els.adminTableBody.innerHTML = `<tr><td colspan="5">No registered users yet.</td></tr>`;
      return;
    }
    els.adminTableBody.innerHTML = "";
    rows.forEach((r) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${r.id}</td>
        <td>${escapeHtml(r.username)}</td>
        <td>${r.best_score}</td>
        <td>${r.levels_completed}</td>
        <td>${r.games_played}</td>
      `;
      els.adminTableBody.appendChild(tr);
    });
  } catch (err) {
    console.warn("Could not load admin dashboard:", err);
    els.adminTableBody.innerHTML = `<tr><td colspan="5">Could not load user data.</td></tr>`;
  }
}


async function fetchQuestions(level) {
  try {
    const res = await fetch(`${API_BASE}/questions?level=${level}`);
    if (!res.ok) throw new Error("bad response");
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("empty");
    return data;
  } catch (err) {
    console.warn("Falling back to local question bank:", err);
    return FALLBACK_QUESTIONS_BY_LEVEL[level]||FALLBACK_QUESTIONS_BY_LEVEL[1];
  }
}

async function fetchLeaderboard() {
  try {
    const res = await fetch(`${API_BASE}/scores`);
    if (!res.ok) throw new Error("bad response");
    return await res.json();
  } catch (err) {
    console.warn("Leaderboard unavailable:", err);
    return [];
  }
}

async function submitScore() {
  try {
    await fetch(`${API_BASE}/scores`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials:"include",
      body: JSON.stringify({
        player_name: state.playerName,
        score: state.score,
        wave_reached: state.level,
      }),
    });
  } catch (err) {
    console.warn("Could not submit score:", err);
  }
}

function openLevelSelect() {
  state.playerName = els.playerName.value.trim() || "anon";
  renderLevelLocks();
  showScreen(els.levelSelect);
}

els.levelGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".level-card");
  if (!card) return;
  startLevel(parseInt(card.dataset.level, 10));
});

async function startLevel(level) {
  state.level = level;
  const cfg = LEVELS[level] || LEVELS[1];
  state.score = 0;
  state.lives = state.maxLives;
  state.integrity = state.maxIntegrity;
  state.questionIndex = 0;
  state.correctCount = 0;
  state.fallSpeed = cfg.fallSpeed;
  state.feedbackActive = false;
  hideFeedbackOverlay();
  updateHud();
  showScreen(els.game);

  state.questions = await fetchQuestions(level);
  state.running = true;
  loadNextQuestion();
  if (!state.rafId) tick(performance.now());
}

function updateHud() {
  els.levelValue.textContent = state.level;
  els.scoreValue.textContent = state.score;

  if (els.timerValue) {
    els.timerValue.textContent = `${state.timer}s`;
    els.timerValue.classList.toggle("timer-warning", state.timer <= 3 && state.timer > 0);
  }

  if (els.livesValue) {
    const full = "❤".repeat(Math.max(0, state.lives));
    const empty = "♡".repeat(Math.max(0, state.maxLives - state.lives));
    els.livesValue.textContent = full + empty;
  }

  const pct = Math.max(0, (state.lives / state.maxLives) * 100);
  els.integrityFill.style.width = `${pct}%`;
  if (pct <= 34) els.integrityFill.style.background = "linear-gradient(90deg, #E15554, #F2A65A)";
  else if (pct <= 67) els.integrityFill.style.background = "linear-gradient(90deg, #F2A65A, #4FD1C5)";
  else els.integrityFill.style.background = "linear-gradient(90deg, #4FD1C5, #7be3d8)";
}

function startTimer() {
  stopTimer();
  state.timer = 5;
  state.timerPaused = false;
  updateHud();
  state.timerInterval = setInterval(() => {
    if (!state.running || state.timerPaused || state.feedbackActive) return;
    state.timer -= 1;
    updateHud();
    if (state.timer <= 0) {
      stopTimer();
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function pauseTimer() {
  state.timerPaused = true;
}

function resumeTimer() {
  state.timerPaused = false;
}

function handleTimeout() {
  if (!state.running || state.feedbackActive) return;
  damage(1, "TIME EXPIRED (5s) — SYSTEM BREACHED");
}

function showFeedbackOverlay(isCorrect, correctText, titleText) {
  if (!els.answerFeedback) return;
  els.answerFeedback.classList.remove("hidden", "feedback-correct", "feedback-wrong");
  els.answerFeedback.classList.add(isCorrect ? "feedback-correct" : "feedback-wrong");

  if (isCorrect) {
    els.feedbackBadge.textContent = "✔ THREAT NEUTRALIZED (+100 PTS)";
    els.feedbackTitle.textContent = "CORRECT!";
    els.feedbackAnswerBox.classList.add("hidden");
  } else {
    els.feedbackBadge.textContent = "✖ DEFENSE BREACHED (-1 LIFE)";
    els.feedbackTitle.textContent = titleText || "INCORRECT!";
    els.feedbackAnswerBox.classList.remove("hidden");
    els.feedbackAnswerText.textContent = correctText;
  }
}

function hideFeedbackOverlay() {
  if (els.answerFeedback) {
    els.answerFeedback.classList.add("hidden");
  }
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function loadNextQuestion() {
  clearBubbles();
  hideFeedbackOverlay();
  if (state.correctCount >= QUESTIONS_PER_LEVEL) { levelClear(); return; }
  if (state.questionIndex >= state.questions.length) state.questionIndex = 0;

  const q = state.questions[state.questionIndex];
  state.questionIndex += 1;
  els.questionText.textContent = q.question;

  const fieldWidth = els.playField.clientWidth;
  const bubbleWidth = 108;
  const answers = shuffleArray(q.answers);
  const gap = fieldWidth / answers.length;

  answers.forEach((answer, i) => {
    const el = document.createElement("div");
    el.className = "bubble";
    el.textContent = answer.text;
    const x = Math.max(4, Math.min(fieldWidth - bubbleWidth - 4, gap * i + (gap - bubbleWidth) / 2));
    el.style.left = `${x}px`;
    el.style.top = `-120px`;
    el.addEventListener("click", () => handleBubbleClick(bubble));

    const bubble = { el, x, y: -120 - i * 40, speed: state.fallSpeed, answer };
    els.playField.appendChild(el);
    state.bubbles.push(bubble);
  });

  startTimer();
}

function clearBubbles() {
  state.bubbles.forEach((b) => b.el.remove());
  state.bubbles = [];
}

function aimTurretAt(x) {
  const fieldRect = els.playField.getBoundingClientRect();
  const dx = x - fieldRect.width / 2;
  const dy = fieldRect.height - 80;
  const angle = Math.atan2(dx, dy) * (180 / Math.PI);
  els.turretBarrel.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}

function firePacket(targetBubble) {
  const fieldRect = els.playField.getBoundingClientRect();
  const packet = document.createElement("div");
  packet.className = "packet";
  const startX = fieldRect.width / 2 - 4;
  const startY = fieldRect.height - 48;
  packet.style.left = `${startX}px`;
  packet.style.top = `${startY}px`;
  els.playField.appendChild(packet);

  const targetX = targetBubble.x + 54;
  const targetY = targetBubble.y + 54;
  const duration = 140;
  const startTime = performance.now();

  function animatePacket(now) {
    const t = Math.min(1, (now - startTime) / duration);
    packet.style.left = `${startX + (targetX - startX) * t}px`;
    packet.style.top = `${startY + (targetY - startY) * t}px`;
    if (t < 1) requestAnimationFrame(animatePacket);
    else packet.remove();
  }
  requestAnimationFrame(animatePacket);
}

function handleBubbleClick(bubble) {
  if (!state.running || state.feedbackActive || !state.bubbles.includes(bubble)) return;
  aimTurretAt(bubble.x + 54);
  firePacket(bubble);

  const isCorrect = bubble.answer.correct;
  bubble.el.classList.add(isCorrect ? "hit-correct" : "hit-wrong");
  playSfx(isCorrect ? sfx.correct : sfx.wrong);

  if (isCorrect) {
    state.score += 100;
    state.correctCount += 1;
    updateHud();
    pauseTimer();
    state.feedbackActive = true;
    showFeedbackOverlay(true, bubble.answer.text);

    setTimeout(() => {
      hideFeedbackOverlay();
      state.feedbackActive = false;
      removeBubble(bubble);
      clearBubbles();
      loadNextQuestion();
    }, 800);
  } else {
    damage(1, "INCORRECT ANSWER");
  }
}

function removeBubble(bubble) {
  bubble.el.remove();
  state.bubbles = state.bubbles.filter((b) => b !== bubble);
}

function damage(amount = 1, reason = null) {
  state.lives = Math.max(0, state.lives - amount);
  state.integrity = Math.max(0, Math.round((state.lives / state.maxLives) * 100));
  updateHud();
  flashFirewall();

  // Find and reveal the correct answer bubble
  const correctBubble = state.bubbles.find((b) => b.answer.correct);
  const correctText = correctBubble ? correctBubble.answer.text : "";
  if (correctBubble) {
    correctBubble.el.classList.add("reveal-correct");
  }

  // Freeze timer and motion
  pauseTimer();
  state.feedbackActive = true;
  showFeedbackOverlay(false, correctText, reason || "INCORRECT!");

  // Keep correct answer visible for 2.5 seconds
  setTimeout(() => {
    hideFeedbackOverlay();
    state.feedbackActive = false;
    clearBubbles();

    if (state.lives <= 0) {
      endGame();
    } else {
      resumeTimer();
      loadNextQuestion();
    }
  }, 2500);
}

function flashFirewall() {
  els.firewallLine.classList.add("breach-flash");
  setTimeout(() => els.firewallLine.classList.remove("breach-flash"), 250);
}

function tick(now) {
  if (!state.running) return;

  // Only move bubbles if not paused during feedback
  if (!state.feedbackActive) {
    const fieldHeight = els.playField.clientHeight;
    const firewallY = fieldHeight - 64;

    for (let i = state.bubbles.length - 1; i >= 0; i--) {
      const bubble = state.bubbles[i];
      bubble.y += bubble.speed * 16;
      bubble.el.style.top = `${bubble.y}px`;
      if (bubble.y >= firewallY) {
        const wasCorrect = bubble.answer.correct;
        removeBubble(bubble);
        if (wasCorrect) {
          damage(1, "CORRECT ANSWER CROSSED FIREWALL");
          break;
        }
      }
    }
  }

  if (state.running) state.rafId = requestAnimationFrame(tick);
}

function levelClear() {
  state.running = false;
  stopTimer();
  hideFeedbackOverlay();
  state.rafId = null;
  clearBubbles();

  const cfg = LEVELS[state.level] || LEVELS[1];
  els.levelClearHeading.textContent = `LEVEL ${state.level} CLEARED`;
  els.levelClearScore.textContent = `${cfg.label} — Score: ${state.score}`;
  playSfx(sfx.levelClear);

  if (state.correctCount >= QUESTIONS_PER_LEVEL) {
    setUnlockedLevel(state.level + 1);
    els.nextLevelBtn.classList.toggle("hidden", state.level >= MAX_LEVEL);
  } else {
    els.nextLevelBtn.classList.add("hidden");
  }
  showScreen(els.levelClear);
  submitScore();
}

function endGame() {
  state.running = false;
  stopTimer();
  hideFeedbackOverlay();
  cancelAnimationFrame(state.rafId);
  state.rafId = null;
  clearBubbles();
  els.gameoverHeading.textContent = "SERVER BREACHED";
  els.finalScore.textContent = `Final score: ${state.score} — Level ${state.level}`;
  playSfx(sfx.gameOver);
  showScreen(els.gameover);
}

async function openLeaderboard() {
  showScreen(els.leaderboard);
  els.leaderboardList.innerHTML = "<li>Loading...</li>";
  const scores = await fetchLeaderboard();
  if (scores.length === 0) {
    els.leaderboardList.innerHTML = "<li>No scores yet — be the first defender.</li>";
    return;
  }
  els.leaderboardList.innerHTML = "";
  scores.forEach((s) => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${escapeHtml(s.player_name)}</span><span>${s.score}</span>`;
    els.leaderboardList.appendChild(li);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

els.playBtn.addEventListener("click", openLevelSelect);
els.leaderboardBtn.addEventListener("click", openLeaderboard);
els.howtoBtn.addEventListener("click",()=>showScreen(els.howto));
els.howtoBackBtn.addEventListener("click",()=>showScreen(els.home));
els.leaderboardBackBtn.addEventListener("click", () => showScreen(els.home));
els.levelBackBtn.addEventListener("click", () => showScreen(els.home));
els.retryBtn.addEventListener("click", () => startLevel(state.level));
els.gameoverMenuBtn.addEventListener("click", () => showScreen(els.levelSelect));
els.submitScoreBtn.addEventListener("click", async () => {
  els.submitScoreBtn.disabled = true;
  els.submitScoreBtn.textContent = "SUBMITTING...";
  await submitScore();
  els.submitScoreBtn.textContent = "SUBMITTED";
});
els.levelClearSubmitBtn.addEventListener("click", async () => {
  els.levelClearSubmitBtn.disabled = true;
  els.levelClearSubmitBtn.textContent = "SUBMITTING...";
  await submitScore();
  els.levelClearSubmitBtn.textContent = "SUBMITTED";
});
els.nextLevelBtn.addEventListener("click", () => startLevel(Math.min(MAX_LEVEL, state.level + 1)));
els.levelClearMenuBtn.addEventListener("click", () => showScreen(els.levelSelect));
function goToLevelSelect() {
  renderLevelLocks();
  showScreen(els.levelSelect);
}

els.gameoverMenuBtn.addEventListener("click", goToLevelSelect);
els.levelClearMenuBtn.addEventListener("click", goToLevelSelect);
let forgotIdentifierType = "email";

function setForgotIdentifierType(type) {
  forgotIdentifierType = type;
  document.getElementById("forgot-identifier-type").value = type;
  if (type === "email") {
    els.forgotIdentifierLabel.textContent = "Email";
    els.forgotIdentifier.type = "email";
    els.forgotIdentifier.placeholder = "you@example.com";
    els.forgotToggleEmailBtn.classList.add("active");
    els.forgotTogglePhoneBtn.classList.remove("active");
  } else {
    els.forgotIdentifierLabel.textContent = "Phone number";
    els.forgotIdentifier.type = "tel";
    els.forgotIdentifier.placeholder = "+1 555 123 4567";
    els.forgotTogglePhoneBtn.classList.add("active");
    els.forgotToggleEmailBtn.classList.remove("active");
  }
  els.forgotIdentifier.value = "";
}

function hideForgotMessages() {
  els.forgotError.classList.add("hidden");
  els.forgotSuccess.classList.add("hidden");
}
function showForgotError(msg) {
  els.forgotError.textContent = msg;
  els.forgotError.classList.remove("hidden");
}
function showForgotSuccess(msg) {
  els.forgotSuccess.textContent = msg;
  els.forgotSuccess.classList.remove("hidden");
}

els.forgotToggleEmailBtn.addEventListener("click", () => setForgotIdentifierType("email"));
els.forgotTogglePhoneBtn.addEventListener("click", () => setForgotIdentifierType("phone"));

els.forgotPasswordBtn.addEventListener("click", () => {
  hideForgotMessages();
  els.forgotForm.reset();
  setForgotIdentifierType("email");
  showScreen(els.forgot);
});
els.forgotBackBtn.addEventListener("click", () => showScreen(els.login));

els.forgotForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideForgotMessages();
  const identifier = els.forgotIdentifier.value.trim();
  const newPassword = els.forgotNewPassword.value;
  const confirmPassword = els.forgotConfirmPassword.value;

  if (!identifier) return;
  if (newPassword.length < 6) return showForgotError("Password must be 6+ characters.");
  if (newPassword !== confirmPassword) return showForgotError("Passwords don't match.");

  els.forgotSubmitBtn.disabled = true;
  try {
    const res = await fetch(`${API_BASE}/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier_type: forgotIdentifierType, identifier, new_password: newPassword }),
    });
    const data = await res.json();
    if (!res.ok) return showForgotError(data.error || "Something went wrong.");
    showForgotSuccess("Password updated — you can log in now.");
    setTimeout(() => { setAuthMode("login"); showScreen(els.login); }, 1500);
  } catch (err) {
    console.warn("Forgot-password request failed:", err);
    showForgotError("Can't reach the server. Is the backend running?");
  } finally {
    els.forgotSubmitBtn.disabled=false;
  }
  
});
setAuthMode("login");

bootSequence();
