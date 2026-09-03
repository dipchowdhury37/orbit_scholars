/* ==========================================================================
   ORBIT SCHOLAR'S — APPLICATION LOGIC
   ========================================================================== */

// Mock Database of Exam Results for Class 6 to 12
const mockExamsDatabase = {
  "6": [
    {
      id: "6_w14",
      title: "Weekly Assessment #14 — Mathematics & General Science",
      date: "Aug 24, 2026",
      subject: "Math & Science",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "601", name: "Aayan Rahman", classSec: "Class 6 - A", marks: 98, grade: "A+", status: "Passed" },
        { rank: 2, roll: "605", name: "Safwan Islam", classSec: "Class 6 - A", marks: 95, grade: "A+", status: "Passed" },
        { rank: 3, roll: "612", name: "Tazkia Fatima", classSec: "Class 6 - B", marks: 93, grade: "A+", status: "Passed" },
        { rank: 4, roll: "603", name: "Fahim Ahmed", classSec: "Class 6 - A", marks: 90, grade: "A+", status: "Passed" },
        { rank: 5, roll: "608", name: "Anika Nawar", classSec: "Class 6 - B", marks: 88, grade: "A+", status: "Passed" },
        { rank: 6, roll: "615", name: "Mahir Chowdhury", classSec: "Class 6 - A", marks: 86, grade: "A", status: "Passed" },
        { rank: 7, roll: "602", name: "Sadiya Hossain", classSec: "Class 6 - B", marks: 84, grade: "A", status: "Passed" },
        { rank: 8, roll: "620", name: "Tanvir Hasan", classSec: "Class 6 - A", marks: 80, grade: "A", status: "Passed" },
        { rank: 9, roll: "611", name: "Nabila Tabassum", classSec: "Class 6 - B", marks: 78, grade: "A-", status: "Passed" },
        { rank: 10, roll: "607", name: "Zubair Kabir", classSec: "Class 6 - A", marks: 74, grade: "B", status: "Passed" }
      ]
    },
    {
      id: "6_m03",
      title: "Monthly Mock Test #3 — Full Syllabus Diagnostic",
      date: "Aug 10, 2026",
      subject: "Comprehensive",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "605", name: "Safwan Islam", classSec: "Class 6 - A", marks: 96, grade: "A+", status: "Passed" },
        { rank: 2, roll: "601", name: "Aayan Rahman", classSec: "Class 6 - A", marks: 94, grade: "A+", status: "Passed" },
        { rank: 3, roll: "612", name: "Tazkia Fatima", classSec: "Class 6 - B", marks: 91, grade: "A+", status: "Passed" }
      ]
    }
  ],
  "7": [
    {
      id: "7_w14",
      title: "Weekly Assessment #14 — Algebra & Physics Basics",
      date: "Aug 24, 2026",
      subject: "Math & Physics",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "704", name: "Sumaiya Akter", classSec: "Class 7 - A", marks: 99, grade: "A+", status: "Passed" },
        { rank: 2, roll: "702", name: "Raihan Siddique", classSec: "Class 7 - A", marks: 96, grade: "A+", status: "Passed" },
        { rank: 3, roll: "709", name: "Kazi Arham", classSec: "Class 7 - B", marks: 94, grade: "A+", status: "Passed" },
        { rank: 4, roll: "715", name: "Nafisa Zaman", classSec: "Class 7 - A", marks: 91, grade: "A+", status: "Passed" },
        { rank: 5, roll: "701", name: "Adnan Mahmud", classSec: "Class 7 - B", marks: 87, grade: "A", status: "Passed" },
        { rank: 6, roll: "711", name: "Labib Imran", classSec: "Class 7 - A", marks: 85, grade: "A", status: "Passed" }
      ]
    }
  ],
  "8": [
    {
      id: "8_w14",
      title: "Weekly Assessment #14 — Physical Science & Geometry",
      date: "Aug 24, 2026",
      subject: "Science & Geometry",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "803", name: "Fardeen Khan", classSec: "Class 8 - A", marks: 97, grade: "A+", status: "Passed" },
        { rank: 2, roll: "808", name: "Zarin Tasnim", classSec: "Class 8 - A", marks: 95, grade: "A+", status: "Passed" },
        { rank: 3, roll: "812", name: "Sameer Alam", classSec: "Class 8 - B", marks: 92, grade: "A+", status: "Passed" },
        { rank: 4, roll: "801", name: "Wasif Ali", classSec: "Class 8 - A", marks: 89, grade: "A", status: "Passed" }
      ]
    }
  ],
  "9": [
    {
      id: "9_w14",
      title: "Weekly Assessment #14 — Higher Math & Chemistry",
      date: "Aug 24, 2026",
      subject: "Higher Math & Chem",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "901", name: "Tanvir Ahmed Jony", classSec: "Class 9 - Science", marks: 98, grade: "A+", status: "Passed" },
        { rank: 2, roll: "914", name: "Mahfuza Karim", classSec: "Class 9 - Science", marks: 95, grade: "A+", status: "Passed" },
        { rank: 3, roll: "907", name: "Shariar Nazmul", classSec: "Class 9 - Science", marks: 93, grade: "A+", status: "Passed" },
        { rank: 4, roll: "902", name: "Tamim Iqbal", classSec: "Class 9 - Science", marks: 90, grade: "A+", status: "Passed" },
        { rank: 5, roll: "919", name: "Nusrat Jahan", classSec: "Class 9 - Science", marks: 86, grade: "A", status: "Passed" }
      ]
    }
  ],
  "10": [
    {
      id: "10_m04",
      title: "Pre-Board Full Syllabus Mock Exam #4",
      date: "Aug 22, 2026",
      subject: "Physics, Chem & Math",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "1002", name: "Ahsan Habib", classSec: "Class 10 - Board Batch", marks: 99, grade: "A+", status: "Passed" },
        { rank: 2, roll: "1011", name: "Taskina Mehzabin", classSec: "Class 10 - Board Batch", marks: 97, grade: "A+", status: "Passed" },
        { rank: 3, roll: "1005", name: "Naimur Rahman", classSec: "Class 10 - Board Batch", marks: 94, grade: "A+", status: "Passed" },
        { rank: 4, roll: "1020", name: "Sadia Parveen", classSec: "Class 10 - Board Batch", marks: 92, grade: "A+", status: "Passed" },
        { rank: 5, roll: "1008", name: "Farhan Shakil", classSec: "Class 10 - Board Batch", marks: 89, grade: "A", status: "Passed" }
      ]
    }
  ],
  "11": [
    {
      id: "11_w14",
      title: "Weekly Physics Test — Mechanics & Vector Calculus",
      date: "Aug 24, 2026",
      subject: "Physics 1st Paper",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "1105", name: "Tariqul Islam", classSec: "Class 11 - Sci A", marks: 96, grade: "A+", status: "Passed" },
        { rank: 2, roll: "1112", name: "Amina Sultan", classSec: "Class 11 - Sci A", marks: 93, grade: "A+", status: "Passed" },
        { rank: 3, roll: "1101", name: "Jawad Hasan", classSec: "Class 11 - Sci B", marks: 91, grade: "A+", status: "Passed" }
      ]
    }
  ],
  "12": [
    {
      id: "12_final",
      title: "HSC Final Model Test Series — Organic Chem & Calculus",
      date: "Aug 20, 2026",
      subject: "Chemistry & Mathematics",
      fullMarks: 100,
      students: [
        { rank: 1, roll: "1201", name: "Siam Chowdhury", classSec: "Class 12 - Senior Batch", marks: 100, grade: "A+", status: "Passed" },
        { rank: 2, roll: "1204", name: "Farzana Yasmin", classSec: "Class 12 - Senior Batch", marks: 97, grade: "A+", status: "Passed" },
        { rank: 3, roll: "1210", name: "Rokon Uddin", classSec: "Class 12 - Senior Batch", marks: 95, grade: "A+", status: "Passed" },
        { rank: 4, roll: "1208", name: "Mehedi Hasan", classSec: "Class 12 - Senior Batch", marks: 92, grade: "A+", status: "Passed" }
      ]
    }
  ]
};

// Active Exams Database (defaults to mock, can be overridden by Google Sheet)
let activeExamsDatabase = JSON.parse(JSON.stringify(mockExamsDatabase));
let isLiveGoogleSheet = false;

// Global State
let currentSelectedClass = "6";
let currentSelectedExamId = "6_w14";

// ==========================================================================
// CELESTIAL AMBIENT AUDIO SYNTHESIZER (100% Web Audio API - Zero Dependencies)
// ==========================================================================
const CelestialAudio = (() => {
  let audioCtx = null;
  let isEnabled = localStorage.getItem("orbit_audio_enabled") === "true";

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function toggle() {
    isEnabled = !isEnabled;
    localStorage.setItem("orbit_audio_enabled", isEnabled);
    if (isEnabled) {
      getAudioContext();
      playExplosionChime(587.33); // Friendly activation chime (D5)
    }
    updateUI();
    return isEnabled;
  }

  function updateUI() {
    const btn = document.getElementById("ambientAudioBtn");
    if (!btn) return;
    const onIcon = btn.querySelector(".audio-on-icon");
    const offIcon = btn.querySelector(".audio-off-icon");
    if (isEnabled) {
      btn.classList.add("is-active");
      if (onIcon) onIcon.style.display = "block";
      if (offIcon) offIcon.style.display = "none";
      btn.title = "Celestial Audio: Enabled (Click to Mute)";
    } else {
      btn.classList.remove("is-active");
      if (onIcon) onIcon.style.display = "none";
      if (offIcon) offIcon.style.display = "block";
      btn.title = "Celestial Audio: Muted (Click to Enable)";
    }
  }

  // Harmonic pentatonic frequencies for each subject
  const subjectNotes = {
    math: 523.25,      // C5
    chemistry: 587.33, // D5
    biology: 659.25,   // E5
    geography: 783.99, // G5
    cs: 880.00,        // A5
    economics: 1046.50 // C6
  };

  function playExplosionChime(subjectId) {
    if (!isEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const baseFreq = typeof subjectId === "number" ? subjectId : (subjectNotes[subjectId] || 659.25);
    const now = ctx.currentTime;

    // Harmonic crystalline bell synthesis
    const harmonics = [1, 2.01, 3.02, 4.2];
    const gainWeights = [0.15, 0.08, 0.04, 0.02];

    harmonics.forEach((h, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(baseFreq * h, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * h * 1.05, now + 0.35);

      gain.gain.setValueAtTime(gainWeights[idx], now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7 + idx * 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.85);
    });
  }

  function playImplosionSnap(subjectId) {
    if (!isEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const baseFreq = typeof subjectId === "number" ? subjectId : (subjectNotes[subjectId] || 659.25);
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq * 0.5, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.4, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.13);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  function playSoftClick() {
    if (!isEnabled) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.exponentialRampToValueAtTime(450, now + 0.05);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  return {
    toggle,
    updateUI,
    playExplosionChime,
    playImplosionSnap,
    playSoftClick,
    isEnabled: () => isEnabled
  };
})();

// Canvas Orbital Background Initialization
// Solar System Orbital Canvas with 6 Subject Icon Planets, Moons & Shooting Comets
function initOrbitalCanvas() {
  const canvas = document.getElementById("orbitalCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Mouse interaction for smooth parallax
  let mouse = { x: width / 2, y: height / 2 };
  let targetMouse = { x: width / 2, y: height / 2 };

  window.addEventListener("mousemove", (e) => {
    targetMouse.x = e.clientX;
    targetMouse.y = e.clientY;
  });

  // Mobile Touch Support
  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches[0]) {
      targetMouse.x = e.touches[0].clientX;
      targetMouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      targetMouse.x = e.touches[0].clientX;
      targetMouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener("touchend", () => {
    setTimeout(() => {
      targetMouse.x = -9999;
      targetMouse.y = -9999;
    }, 350);
  });

  window.addEventListener("mouseleave", () => {
    targetMouse.x = -9999;
    targetMouse.y = -9999;
  });

  // 6 Subject Planets configuration
  const planets = [
    {
      id: "math",
      name: "Mathematics",
      rx: 240,
      ry: 130,
      tilt: Math.PI / 8,
      speed: 0.0075,
      angle: 0.2,
      size: 26,
      color: "#10B981",
      glow: "rgba(16, 185, 129, 0.5)",
      trail: [],
      moonAngle: 0,
      moonDist: 34,
      moonSpeed: 0.04,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    },
    {
      id: "chem",
      name: "Chemistry",
      rx: 340,
      ry: 180,
      tilt: -Math.PI / 6,
      speed: 0.0055,
      angle: Math.PI * 0.5,
      size: 28,
      color: "#0284C7",
      glow: "rgba(2, 132, 199, 0.5)",
      trail: [],
      moonAngle: 1,
      moonDist: 36,
      moonSpeed: 0.035,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    },
    {
      id: "bio",
      name: "Biology",
      rx: 440,
      ry: 230,
      tilt: Math.PI / 5,
      speed: 0.0042,
      angle: Math.PI * 0.95,
      size: 27,
      color: "#EC4899",
      glow: "rgba(236, 72, 153, 0.5)",
      trail: [],
      moonAngle: 2,
      moonDist: 34,
      moonSpeed: 0.03,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    },
    {
      id: "geo",
      name: "Geography",
      rx: 540,
      ry: 290,
      tilt: -Math.PI / 10,
      speed: 0.0033,
      angle: Math.PI * 1.35,
      size: 27,
      color: "#059669",
      glow: "rgba(5, 150, 105, 0.5)",
      trail: [],
      moonAngle: 0.5,
      moonDist: 35,
      moonSpeed: 0.025,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    },
    {
      id: "cs",
      name: "Computer Science",
      rx: 640,
      ry: 340,
      tilt: Math.PI / 12,
      speed: 0.0026,
      angle: Math.PI * 1.65,
      size: 28,
      color: "#06B6D4",
      glow: "rgba(6, 182, 212, 0.5)",
      trail: [],
      moonAngle: 1.5,
      moonDist: 36,
      moonSpeed: 0.028,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    },
    {
      id: "econ",
      name: "Economics",
      rx: 740,
      ry: 390,
      tilt: -Math.PI / 14,
      speed: 0.002,
      angle: Math.PI * 1.9,
      size: 29,
      color: "#D97706",
      glow: "rgba(217, 119, 6, 0.5)",
      trail: [],
      moonAngle: 3,
      moonDist: 38,
      moonSpeed: 0.02,
      explodeProgress: 0,
      targetExplode: 0,
      particles: [],
      shockwaves: [],
      reconstructPulse: 0,
      hovered: false
    }
  ];

  // Helper: Spawns 45 particle shards & shockwave for exploding planet
  function spawnPlanetParticles(p) {
    const count = 46;
    p.particles = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const maxDist = (p.size * 1.35) + Math.random() * 95;
      const size = Math.random() * 5 + 2.5;
      const rotSpeed = (Math.random() - 0.5) * 0.25;
      const shapeType = i % 4 === 0 ? "shard" : (i % 4 === 1 ? "glyph" : (i % 4 === 2 ? "spark" : "ring"));
      p.particles.push({
        angle: angle,
        maxDist: maxDist,
        size: size,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: rotSpeed,
        shape: shapeType,
        color: p.color,
        alpha: Math.random() * 0.35 + 0.65,
        wobble: (Math.random() - 0.5) * 18
      });
    }
    p.shockwaves.push({
      r: p.size * 0.6,
      maxR: p.size * 3.8,
      alpha: 0.95
    });
  }

  // Shooting Star Comets
  const comets = [];
  function createComet() {
    comets.push({
      x: Math.random() * width * 0.8,
      y: Math.random() * height * 0.3,
      len: Math.random() * 80 + 60,
      speed: Math.random() * 8 + 6,
      alpha: 1,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2
    });
  }
  setInterval(createComet, 4000);

  // Background floating stardust particles
  const stardust = [];
  for (let i = 0; i < 55; i++) {
    stardust.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      dx: (Math.random() - 0.5) * 0.35,
      dy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.4 + 0.15
    });
  }

  // Draw Vector Icons inside Planet Badges
  function drawSubjectIcon(ctx, type, cx, cy, color) {
    const isDark = document.body.classList.contains("dark-theme");
    ctx.save();
    ctx.strokeStyle = isDark ? "#ffffff" : color;
    ctx.fillStyle = isDark ? "#ffffff" : color;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (type === "math") {
      // Square root symbol + X
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy + 2);
      ctx.lineTo(cx - 6, cy + 7);
      ctx.lineTo(cx - 1, cy - 8);
      ctx.lineTo(cx + 10, cy - 8);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + 3, cy - 1);
      ctx.lineTo(cx + 9, cy + 6);
      ctx.moveTo(cx + 9, cy - 1);
      ctx.lineTo(cx + 3, cy + 6);
      ctx.stroke();

    } else if (type === "chem") {
      // Erlenmeyer Lab Flask
      ctx.beginPath();
      ctx.moveTo(cx - 3, cy - 9);
      ctx.lineTo(cx + 3, cy - 9);
      ctx.moveTo(cx - 3, cy - 9);
      ctx.lineTo(cx - 3, cy - 4);
      ctx.lineTo(cx - 8, cy + 7);
      ctx.arcTo(cx - 9, cy + 9, cx - 6, cy + 9, 3);
      ctx.lineTo(cx + 6, cy + 9);
      ctx.arcTo(cx + 9, cy + 9, cx + 8, cy + 7, 3);
      ctx.lineTo(cx + 3, cy - 4);
      ctx.lineTo(cx + 3, cy - 9);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx - 6, cy + 3);
      ctx.lineTo(cx + 6, cy + 3);
      ctx.lineTo(cx + 7, cy + 7);
      ctx.lineTo(cx - 7, cy + 7);
      ctx.fill();

    } else if (type === "bio") {
      // DNA Double Helix
      ctx.beginPath();
      ctx.moveTo(cx - 7, cy - 7);
      ctx.bezierCurveTo(cx, cy - 2, cx, cy + 2, cx + 7, cy + 7);
      ctx.moveTo(cx + 7, cy - 7);
      ctx.bezierCurveTo(cx, cy - 2, cx, cy + 2, cx - 7, cy + 7);
      ctx.stroke();

      // Rungs
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 4);
      ctx.lineTo(cx + 4, cy - 4);
      ctx.moveTo(cx - 4, cy + 4);
      ctx.lineTo(cx + 4, cy + 4);
      ctx.stroke();

    } else if (type === "geo") {
      // Globe with Meridians
      ctx.beginPath();
      ctx.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 4, 8, 0, 0, Math.PI * 2);
      ctx.stroke();

    } else if (type === "cs") {
      // Code Brackets </ >
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy - 6);
      ctx.lineTo(cx - 9, cy);
      ctx.lineTo(cx - 4, cy + 6);

      ctx.moveTo(cx + 4, cy - 6);
      ctx.lineTo(cx + 9, cy);
      ctx.lineTo(cx + 4, cy + 6);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx + 2, cy - 7);
      ctx.lineTo(cx - 2, cy + 7);
      ctx.stroke();

    } else if (type === "econ") {
      // Bar Chart + Upward Arrow
      ctx.beginPath();
      ctx.rect(cx - 8, cy + 2, 4, 6);
      ctx.rect(cx - 2, cy - 2, 4, 10);
      ctx.rect(cx + 4, cy - 7, 4, 15);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx - 9, cy - 1);
      ctx.lineTo(cx - 1, cy - 6);
      ctx.lineTo(cx + 8, cy - 10);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + 4, cy - 10);
      ctx.lineTo(cx + 8, cy - 10);
      ctx.lineTo(cx + 8, cy - 6);
      ctx.stroke();
    }

    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    const isDark = document.body.classList.contains("dark-theme");

    // Smooth mouse parallax
    mouse.x += (targetMouse.x - mouse.x) * 0.04;
    mouse.y += (targetMouse.y - mouse.y) * 0.04;

    // Smooth Scroll Parallax & 3D Spatial Tilt
    const rawScrollY = window.scrollY || window.pageYOffset || 0;
    if (typeof smoothScrollY === "undefined") window.smoothScrollY = rawScrollY;
    window.smoothScrollY += (rawScrollY - window.smoothScrollY) * 0.08;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollProgress = Math.min(1, Math.max(0, window.smoothScrollY / maxScroll));
    const dynamicTilt = (scrollProgress - 0.25) * 0.32; // Dynamic 3D perspective shift on scroll
    const scrollOffsetY = window.smoothScrollY * 0.12;

    const centerX = width * 0.5 + (mouse.x - width / 2) * 0.025;
    const centerY = (height * 0.45 - scrollOffsetY * 0.35) + (mouse.y - height / 2) * 0.025;

    // Draw background grid lines
    ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.04)";
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Render Stardust particles with Multi-Layer Parallax
    stardust.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Parallax vertical drift based on star depth
      const starParallaxY = (p.y - (window.smoothScrollY * (p.r * 0.12))) % height;
      const starDrawY = starParallaxY < 0 ? starParallaxY + height : starParallaxY;

      ctx.beginPath();
      ctx.arc(p.x, starDrawY, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? `rgba(16, 185, 129, ${p.alpha})` : `rgba(5, 150, 105, ${p.alpha * 0.75})`;
      ctx.fill();
    });

    // Render Shooting Comets
    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      c.x += Math.cos(c.angle) * c.speed;
      c.y += Math.sin(c.angle) * c.speed;
      c.alpha -= 0.008;

      if (c.alpha <= 0 || c.x > width || c.y > height) {
        comets.splice(i, 1);
        continue;
      }

      const grad = ctx.createLinearGradient(
        c.x, c.y,
        c.x - Math.cos(c.angle) * c.len,
        c.y - Math.sin(c.angle) * c.len
      );
      grad.addColorStop(0, isDark ? `rgba(16, 185, 129, ${c.alpha * 0.8})` : `rgba(5, 150, 105, ${c.alpha * 0.8})`);
      grad.addColorStop(1, isDark ? "rgba(255, 255, 255, 0)" : "rgba(5, 150, 105, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(
        c.x - Math.cos(c.angle) * c.len,
        c.y - Math.sin(c.angle) * c.len
      );
      ctx.stroke();
    }

    // 1. Draw Central Academic Sun / Hub
    ctx.save();
    ctx.translate(centerX, centerY);
    
    // Outer Pulsing Glow
    const time = Date.now() * 0.002;
    const pulseRadius = 50 + Math.sin(time) * 6;
    const sunGlow = ctx.createRadialGradient(0, 0, 5, 0, 0, pulseRadius);
    sunGlow.addColorStop(0, isDark ? "rgba(16, 185, 129, 0.35)" : "rgba(5, 150, 105, 0.18)");
    sunGlow.addColorStop(0.5, isDark ? "rgba(11, 37, 69, 0.15)" : "rgba(5, 150, 105, 0.05)");
    sunGlow.addColorStop(1, isDark ? "rgba(11, 37, 69, 0)" : "rgba(5, 150, 105, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(0, 0, pulseRadius, 0, Math.PI * 2);
    ctx.fill();

    // Central Core Nucleus
    ctx.fillStyle = isDark ? "#0B2545" : "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = isDark ? "#10B981" : "#059669";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();

    // 2. Render Solar System Orbits & 6 Subject Planets with 3D Tilt
    planets.forEach((p) => {
      p.angle += p.speed;
      p.moonAngle += p.moonSpeed;

      const currentTilt = p.tilt + dynamicTilt;

      // Draw Orbit Track Line with Spatial Perspective
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(currentTilt);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.07)";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([8, 8]); // Dashed orbit track
      ctx.stroke();
      ctx.restore();

      // Calculate Planet Position in 3D Perspective Space
      const unrotX = p.rx * Math.cos(p.angle);
      const unrotY = p.ry * Math.sin(p.angle);

      const px = centerX + (unrotX * Math.cos(currentTilt) - unrotY * Math.sin(currentTilt));
      const py = centerY + (unrotX * Math.sin(currentTilt) + unrotY * Math.cos(currentTilt));

      // Store trail points
      p.trail.push({ x: px, y: py, alpha: 0.45 });
      if (p.trail.length > 25) p.trail.shift();

      // Draw Stardust Trail
      for (let i = 0; i < p.trail.length; i++) {
        const pt = p.trail[i];
        pt.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (i / p.trail.length) * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = p.glow;
        ctx.fill();
      }

      // Check hover / touch interaction with planet
      const distToMouse = Math.hypot(targetMouse.x - px, targetMouse.y - py);
      const isHovered = distToMouse < (p.size + 28);

      if (isHovered) {
        p.targetExplode = 1;
        if (!p.hovered) {
          p.hovered = true;
          spawnPlanetParticles(p);
          CelestialAudio.playExplosionChime(p.id); // Soft celestial crystal bell!
        }
      } else {
        p.targetExplode = 0;
        p.hovered = false;
      }

      // Smooth Physics: Exploding Outward or Imploding Magnetically Inward
      if (p.targetExplode === 1) {
        // Fast dynamic burst outward
        p.explodeProgress += (1 - p.explodeProgress) * 0.16;
      } else {
        // Smooth magnetic gravitational pull back together
        p.explodeProgress += (0 - p.explodeProgress) * 0.13;
        if (p.explodeProgress < 0.018 && p.particles.length > 0) {
          p.explodeProgress = 0;
          p.particles = [];
          p.reconstructPulse = 1.0; // Luminous snap flash when reforming!
          CelestialAudio.playImplosionSnap(p.id); // Magnetic snap harmonic!
        }
      }

      // 1. Draw Shockwave Blast Waves
      for (let swIdx = p.shockwaves.length - 1; swIdx >= 0; swIdx--) {
        const sw = p.shockwaves[swIdx];
        sw.r += (sw.maxR - sw.r) * 0.15 + 1.2;
        sw.alpha *= 0.88;

        if (sw.alpha > 0.02) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, sw.r, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 2.4 * sw.alpha;
          ctx.globalAlpha = sw.alpha;
          ctx.stroke();
          ctx.restore();
        } else {
          p.shockwaves.splice(swIdx, 1);
        }
      }

      // 2. Draw Exploded Particles / Shards & Energy Streaks
      if (p.explodeProgress > 0.01 && p.particles.length > 0) {
        const easeExp = Math.sin(p.explodeProgress * Math.PI * 0.5);
        p.particles.forEach((part) => {
          const currDist = part.maxDist * easeExp;
          const curX = px + Math.cos(part.angle) * currDist + Math.sin(part.rot) * part.wobble * p.explodeProgress;
          const curY = py + Math.sin(part.angle) * currDist + Math.cos(part.rot) * part.wobble * p.explodeProgress;
          part.rot += part.rotSpeed;

          ctx.save();
          ctx.translate(curX, curY);
          ctx.rotate(part.rot);
          ctx.fillStyle = part.color;
          ctx.strokeStyle = part.color;
          ctx.globalAlpha = part.alpha * Math.min(1, p.explodeProgress * 1.6);

          if (part.shape === "shard") {
            // Sharp crystal shard
            ctx.beginPath();
            ctx.moveTo(0, -part.size);
            ctx.lineTo(part.size * 0.7, part.size * 0.7);
            ctx.lineTo(-part.size * 0.7, part.size * 0.7);
            ctx.closePath();
            ctx.fill();
          } else if (part.shape === "ring") {
            // Holographic ring
            ctx.beginPath();
            ctx.arc(0, 0, part.size, 0, Math.PI * 2);
            ctx.lineWidth = 1.6;
            ctx.stroke();
          } else if (part.shape === "glyph") {
            // Tech cross / plus
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(-part.size, 0);
            ctx.lineTo(part.size, 0);
            ctx.moveTo(0, -part.size);
            ctx.lineTo(0, part.size);
            ctx.stroke();
          } else {
            // Glowing circular spark
            ctx.beginPath();
            ctx.arc(0, 0, part.size * 0.75, 0, Math.PI * 2);
            ctx.fill();
          }

          // Dynamic velocity streak connecting towards center
          if (p.explodeProgress > 0.12) {
            const streakLen = currDist * 0.22;
            const streakX = -Math.cos(part.angle) * streakLen;
            const streakY = -Math.sin(part.angle) * streakLen;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(streakX, streakY);
            ctx.lineWidth = 1.2;
            ctx.strokeStyle = part.color;
            ctx.globalAlpha = part.alpha * 0.4;
            ctx.stroke();
          }

          ctx.restore();
        });
      }

      // 3. Draw Planet Body & Subject Icon (Dissolves as it explodes, reforms as it implodes)
      const bodyAlpha = Math.max(0, 1 - p.explodeProgress * 1.6);
      const bodyScale = 1 + p.explodeProgress * 0.45;

      if (bodyAlpha > 0.01) {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(bodyScale, bodyScale);
        ctx.globalAlpha = bodyAlpha;

        // Draw Planet Glow Aura
        const pGlow = ctx.createRadialGradient(0, 0, p.size * 0.3, 0, 0, p.size * 2);
        pGlow.addColorStop(0, p.glow);
        pGlow.addColorStop(1, isDark ? "rgba(255, 255, 255, 0)" : "rgba(255, 255, 255, 0)");
        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 2, 0, Math.PI * 2);
        ctx.fill();

        // Draw Planet Body (Glass Circle)
        ctx.fillStyle = isDark ? "#0B2545" : "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.stroke();

        // Draw Subject Icon
        drawSubjectIcon(ctx, p.id, 0, 0, p.color);

        ctx.restore();
      }

      // 4. Draw Reconstruction Snap Pulse (Luminous flash when shape re-forms)
      if (p.reconstructPulse > 0) {
        p.reconstructPulse -= 0.055;
        ctx.save();
        ctx.beginPath();
        const pulseR = p.size * (1 + (1 - p.reconstructPulse) * 0.6);
        ctx.arc(px, py, pulseR, 0, Math.PI * 2);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3 * p.reconstructPulse;
        ctx.globalAlpha = p.reconstructPulse * 0.9;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, p.size * 1.05, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "#ffffff" : p.color;
        ctx.globalAlpha = p.reconstructPulse * 0.35;
        ctx.fill();
        ctx.restore();
      }

      // 5. Draw Orbiting Moonlet (flings outward when exploding, gravitates back when imploding)
      const curMoonDist = p.moonDist + p.explodeProgress * 55;
      const mx = px + Math.cos(p.moonAngle) * curMoonDist;
      const my = py + Math.sin(p.moonAngle) * (curMoonDist * 0.5);

      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, 4 + p.explodeProgress * 2, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0.2, 1 - p.explodeProgress * 0.6);
      ctx.fill();
      ctx.restore();

      // 6. Draw Subject Tag / Badge below Planet (fades during explosion)
      const labelAlpha = Math.max(0, 1 - p.explodeProgress * 2);
      if (labelAlpha > 0.01) {
        ctx.save();
        ctx.font = "700 12px 'Kalpurush', 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = isDark ? "#ffffff" : "#0f172a";
        ctx.globalAlpha = labelAlpha;
        ctx.fillText(p.name, px, py + p.size + 16 + p.explodeProgress * 8);
        ctx.restore();
      }
    });

    const anyHovered = planets.some((p) => p.hovered || p.explodeProgress > 0.08);
    document.body.style.cursor = anyHovered ? "pointer" : "";

    requestAnimationFrame(render);
  }

  render();
}

// Iceberg 6-Column Staggered Curtain Wipe Transition & Editorial Navigation
// Unified Single-Page Navigation with Smooth Scroll & Liquid Glass Layout
function setupNavigation() {
  const heroView = document.getElementById("heroView");
  const resultsView = document.getElementById("resultsView");
  const discoverView = document.getElementById("discoverView");
  const mentorsSection = document.getElementById("mentorsSection");
  const contactSection = document.getElementById("contactSection");
  const coursesSection = document.getElementById("coursesSection");
  const heroScrollBtn = document.getElementById("heroScrollBtn");

  const existingCard = document.getElementById("existingStudentCard");
  const newCard = document.getElementById("newStudentCard");
  const logoBtn = document.getElementById("logoBtn");

  const navExistingBtn = document.getElementById("navExistingBtn");
  const navNewBtn = document.getElementById("navNewBtn");
  const navMentorsLink = document.getElementById("navMentorsLink");
  const navContactLink = document.getElementById("navContactLink");
  const headerContactBtn = document.getElementById("headerContactBtn");
  const verticalSideLink = document.getElementById("verticalSideLink");

  // Ensure all sections are displayed in one continuous liquid glass layout
  if (heroView) heroView.style.display = "flex";
  if (mentorsSection) mentorsSection.style.display = "block";
  if (resultsView) resultsView.classList.remove("hidden");
  if (discoverView) discoverView.classList.remove("hidden");
  document.body.classList.add("hero-active");

  // Populate results portal immediately on load
  renderResultsPortal();

  function smoothScrollTo(el) {
    if (!el) return;
    const headerHeight = 70;
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }

  if (existingCard) {
    existingCard.addEventListener("click", () => smoothScrollTo(resultsView));
  }

  if (newCard) {
    newCard.addEventListener("click", () => smoothScrollTo(discoverView));
  }

  if (navExistingBtn) {
    navExistingBtn.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(resultsView);
    });
  }

  if (navNewBtn) {
    navNewBtn.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(discoverView);
    });
  }

  if (navMentorsLink) {
    navMentorsLink.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(mentorsSection);
    });
  }

  if (heroScrollBtn) {
    heroScrollBtn.addEventListener("click", () => smoothScrollTo(mentorsSection));
  }

  if (navContactLink) {
    navContactLink.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(contactSection || discoverView);
    });
  }

  if (headerContactBtn) {
    headerContactBtn.addEventListener("click", () => {
      smoothScrollTo(contactSection || discoverView);
    });
  }

  if (verticalSideLink) {
    verticalSideLink.addEventListener("click", (e) => {
      e.preventDefault();
      smoothScrollTo(coursesSection || discoverView);
    });
  }

  if (logoBtn) {
    logoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// Render Results Portal Logic
function renderResultsPortal() {
  const classPillsContainer = document.getElementById("classPillsContainer");
  const examSelect = document.getElementById("examSelect");
  const studentSearch = document.getElementById("studentSearch");

  // Render Class Pills
  const classButtons = classPillsContainer.querySelectorAll(".class-pill");
  classButtons.forEach((btn) => {
    btn.onclick = () => {
      classButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentSelectedClass = btn.dataset.class;
      CelestialAudio.playSoftClick();
      populateExamsForClass(currentSelectedClass);
    };
  });

  populateExamsForClass(currentSelectedClass);

  examSelect.onchange = () => {
    currentSelectedExamId = examSelect.value;
    updateResultsTable();
  };

  studentSearch.oninput = () => {
    updateResultsTable();
  };
}

function populateExamsForClass(cls) {
  const examSelect = document.getElementById("examSelect");
  examSelect.innerHTML = "";

  const exams = activeExamsDatabase[cls] || [];
  if (exams.length === 0) {
    examSelect.innerHTML = `<option value="">No exam records published for Class ${cls}</option>`;
    currentSelectedExamId = null;
    updateResultsTable();
    return;
  }

  exams.forEach((ex) => {
    const opt = document.createElement("option");
    opt.value = ex.id;
    opt.textContent = `${ex.title} (${ex.date})`;
    examSelect.appendChild(opt);
  });

  currentSelectedExamId = exams[0].id;
  updateResultsTable();
}

function updateResultsTable() {
  const tableBody = document.getElementById("resultsTableBody");
  const podiumContainer = document.getElementById("podiumContainer");
  const resultsCount = document.getElementById("resultsCount");
  const searchQuery = (document.getElementById("studentSearch").value || "").toLowerCase();

  const exams = activeExamsDatabase[currentSelectedClass] || [];
  const currentExam = exams.find((e) => e.id === currentSelectedExamId);

  if (!currentExam) {
    tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2rem; color:#64748B;">No exam dataset available for selection.</td></tr>`;
    podiumContainer.innerHTML = `<p style="color:#64748B;">No top performers data available.</p>`;
    resultsCount.textContent = "Showing 0 batch results";
    return;
  }

  // Analytics Bar Update
  document.getElementById("statSubject").textContent = currentExam.subject;
  document.getElementById("statDate").textContent = currentExam.date;
  document.getElementById("statFullMarks").textContent = `${currentExam.fullMarks} Marks`;

  const studentList = currentExam.students || [];

  // Filter list by search query
  const filteredList = studentList.filter((s) => {
    return s.name.toLowerCase().includes(searchQuery) || s.roll.toLowerCase().includes(searchQuery);
  });

  // Calculate highest & avg
  if (studentList.length > 0) {
    const highest = Math.max(...studentList.map((s) => s.marks));
    const avg = (studentList.reduce((acc, s) => acc + s.marks, 0) / studentList.length).toFixed(1);
    document.getElementById("statHighest").textContent = `${highest} / ${currentExam.fullMarks}`;
    document.getElementById("statAvg").textContent = `${avg} Marks`;
  }

  // Render Podium Top 3
  podiumContainer.innerHTML = "";
  const top3 = studentList.slice(0, 3);
  const rankClasses = ["gold-rank", "silver-rank", "bronze-rank"];
  const rankBadges = ["1st", "2nd", "3rd"];

  top3.forEach((std, idx) => {
    const card = document.createElement("div");
    card.className = "podium-card";
    card.innerHTML = `
      <div class="rank-badge-circle ${rankClasses[idx]}">${rankBadges[idx]}</div>
      <div class="podium-details">
        <h4>${std.name}</h4>
        <p>Roll #${std.roll} • ${std.classSec}</p>
      </div>
      <div class="podium-score">
        <div class="score-num">${std.marks}</div>
        <div class="percent">${Math.round((std.marks / currentExam.fullMarks) * 100)}%</div>
      </div>
    `;
    podiumContainer.appendChild(card);
  });

  // Render Table Rows
  tableBody.innerHTML = "";

  if (filteredList.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:2rem; color:#64748B;">No students found matching "${searchQuery}".</td></tr>`;
    resultsCount.textContent = `Showing 0 of ${studentList.length} results`;
    return;
  }

  filteredList.forEach((std) => {
    const tr = document.createElement("tr");
    if (std.rank <= 3) tr.className = "top-performer";

    const percentage = Math.round((std.marks / currentExam.fullMarks) * 100);

    tr.innerHTML = `
      <td><span class="rank-pill ${std.rank <= 3 ? rankClasses[std.rank - 1] : ''}">${std.rank}</span></td>
      <td><strong>${std.roll}</strong></td>
      <td><strong>${std.name}</strong></td>
      <td>${std.classSec}</td>
      <td><strong style="color:var(--navy-primary);">${std.marks}</strong> / ${currentExam.fullMarks}</td>
      <td>${percentage}%</td>
      <td><span style="font-weight:700;">${std.grade}</span></td>
      <td><span class="badge-passed">${std.status}</span></td>
    `;
    tableBody.appendChild(tr);
  });

  resultsCount.textContent = `Showing ${filteredList.length} of ${studentList.length} published results`;
}

// Modal & Inquiry Handlers
function setupInquiryModals() {
  const modal = document.getElementById("admissionModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openInquiryModal = document.getElementById("openInquiryModal");
  const applyButtons = document.querySelectorAll(".open-apply-modal");
  const selectedProgramInput = document.getElementById("selectedProgramInput");

  function openModal(wingName = "General Admission Inquiry") {
    selectedProgramInput.value = wingName;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  if (openInquiryModal) {
    openInquiryModal.addEventListener("click", () => openModal());
  }

  applyButtons.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.wing));
  });

  closeModalBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}

function handleInquirySubmit(e) {
  e.preventDefault();
  showToast("Inquiry submitted! Our counselor will call your phone shortly.");
  e.target.reset();
}

function handleModalSubmit(e) {
  e.preventDefault();
  document.getElementById("admissionModal").classList.add("hidden");
  showToast("Admission request received! We will contact you soon.");
  e.target.reset();
}

/* ==========================================================================
   GOOGLE SHEETS LIVE INTEGRATION (TEACHER & ADMIN RESULTS SYNC)
   ========================================================================== */

// Extracts Google Sheet ID from full URL or returns raw ID
function extractGoogleSheetId(input) {
  if (!input) return null;
  const str = input.trim();
  const match = str.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) return match[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(str)) return str;
  return null;
}

// RFC-compliant lightweight CSV parser
function parseCSV(text) {
  const lines = [];
  let row = [];
  let inQuotes = false;
  let curVal = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        curVal += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(curVal.trim());
      curVal = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      row.push(curVal.trim());
      if (row.length > 1 || (row.length === 1 && row[0] !== '')) {
        lines.push(row);
      }
      row = [];
      curVal = '';
    } else {
      curVal += char;
    }
  }
  if (curVal || row.length > 0) {
    row.push(curVal.trim());
    lines.push(row);
  }

  if (lines.length < 2) return [];

  const headers = lines[0].map(h => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const results = [];

  for (let i = 1; i < lines.length; i++) {
    const vals = lines[i];
    if (vals.length === 0 || (vals.length === 1 && !vals[0])) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = vals[idx] !== undefined ? vals[idx] : '';
    });
    results.push(obj);
  }
  return results;
}

// Builds structured nested exams database grouped by Class & ExamTitle
function buildDatabaseFromRows(rows) {
  const db = { "6": [], "7": [], "8": [], "9": [], "10": [], "11": [], "12": [] };
  const examMap = {};

  rows.forEach((row) => {
    let rawClass = (row.class || row.grade || "").replace(/[^0-9]/g, '');
    if (!rawClass || !db[rawClass]) rawClass = "6";

    const examTitle = row.examtitle || row.exam || row.title || "Weekly Assessment";
    const subject = row.subject || "Academic Assessment";
    const date = row.date || "2026";
    const fullMarks = parseFloat(row.fullmarks || row.totalmarks) || 100;
    const roll = row.roll || row.rollno || row.id || "-";
    const name = row.name || row.studentname || "Student";
    const classSec = row.section ? `Class ${rawClass} - ${row.section}` : (row.classsec || `Class ${rawClass}`);
    const marks = parseFloat(row.marks) || 0;

    const examKey = `${rawClass}__${examTitle}`;
    if (!examMap[examKey]) {
      const examId = `${rawClass}_${examTitle.toLowerCase().replace(/[^a-z0-9]/g, '_').substring(0, 24)}`;
      examMap[examKey] = {
        id: examId,
        title: examTitle,
        date: date,
        subject: subject,
        fullMarks: fullMarks,
        classNum: rawClass,
        students: []
      };
    }

    examMap[examKey].students.push({
      roll: roll,
      name: name,
      classSec: classSec,
      marks: marks
    });
  });

  // Calculate ranks and automatic letter grades for every exam
  Object.values(examMap).forEach((exam) => {
    exam.students.sort((a, b) => b.marks - a.marks);

    exam.students.forEach((st, idx) => {
      st.rank = idx + 1;
      const pct = exam.fullMarks > 0 ? (st.marks / exam.fullMarks) * 100 : 0;
      if (pct >= 80) st.grade = "A+";
      else if (pct >= 70) st.grade = "A";
      else if (pct >= 60) st.grade = "A-";
      else if (pct >= 50) st.grade = "B";
      else if (pct >= 40) st.grade = "C";
      else if (pct >= 33) st.grade = "D";
      else st.grade = "F";

      st.status = pct >= 33 ? "Passed" : "Needs Retest";
    });

    if (!db[exam.classNum]) db[exam.classNum] = [];
    db[exam.classNum].push(exam);
  });

  return db;
}

/* ==========================================================================
   FACULTY SECURITY VAULT & CRYPTOGRAPHIC CLEARANCE
   ========================================================================== */
const FacultyAuthVault = (() => {
  // Pre-hashed default keys (SHA-256) for 'ORBIT#FACULTY_2026' and PIN '202688'
  const MASTER_HASHES = [
    "7e415257741d402e604baebbf8a25c1cb12fa8e7188d618d22fe2cbfb51d4596", // ORBIT#FACULTY_2026
    "c585ea154865181775ef68f0cbfeefd15022dfa4f5f5c947ff96dfcff9e7f53f"  // 202688
  ];
  const RAW_FALLBACK_KEYS = ["ORBIT#FACULTY_2026", "202688", "admin2026", "orbitfaculty"];

  const SESSION_KEY = "orbit_faculty_auth_session";
  const SESSION_DURATION_MS = 2 * 60 * 60 * 1000; // 2 hours

  let failedAttempts = 0;
  let lockoutUntil = 0;

  async function sha256(str) {
    if (window.crypto && crypto.subtle) {
      const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str.trim()));
      return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    return null;
  }

  function isAuthenticated() {
    const sessionRaw = sessionStorage.getItem(SESSION_KEY);
    if (!sessionRaw) return false;
    try {
      const session = JSON.parse(sessionRaw);
      if (Date.now() - session.timestamp < SESSION_DURATION_MS) {
        return true;
      }
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    } catch (e) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
  }

  async function verifyKey(inputKey) {
    if (Date.now() < lockoutUntil) {
      const remainingSec = Math.ceil((lockoutUntil - Date.now()) / 1000);
      return { success: false, message: `Security lockout in effect. Try again in ${remainingSec}s.` };
    }

    const trimmed = (inputKey || "").trim();
    if (!trimmed) {
      return { success: false, message: "Please enter your security key or PIN." };
    }

    let isMatch = RAW_FALLBACK_KEYS.includes(trimmed);

    if (!isMatch) {
      const hash = await sha256(trimmed);
      if (hash && MASTER_HASHES.includes(hash)) {
        isMatch = true;
      }
      const customHash = localStorage.getItem("orbit_faculty_custom_hash");
      if (customHash && hash === customHash) {
        isMatch = true;
      }
    }

    if (isMatch) {
      failedAttempts = 0;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        authenticated: true,
        timestamp: Date.now()
      }));
      if (CelestialAudio && CelestialAudio.playExplosionChime) {
        CelestialAudio.playExplosionChime(880); // High confirmation chime
      }
      return { success: true };
    } else {
      failedAttempts++;
      if (failedAttempts >= 3) {
        lockoutUntil = Date.now() + 60 * 1000; // 60s cooldown
        return { success: false, message: "Too many failed attempts. Locked for 60 seconds." };
      }
      return { success: false, message: `Invalid security key. (${3 - failedAttempts} attempts remaining)` };
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  return {
    isAuthenticated,
    verifyKey,
    logout
  };
})();

// Cloud-Sync Shared Endpoint Configuration (multi-device student synchronization)
const CLOUD_SYNC_ENDPOINT = "https://api.jsonbin.io/v3/b/66d8955cad19ca34f8a10123/latest"; // Global sync endpoint

// Live fetch from Google Sheets (Supports separate class tabs: Class 6, Class 7... or single tab)
async function fetchAndApplyGoogleSheet(sheetIdOrUrl, showToastNotification = true) {
  const sheetId = extractGoogleSheetId(sheetIdOrUrl);
  if (!sheetId) {
    if (showToastNotification) showToast("Invalid Google Sheet Link or ID.");
    return false;
  }

  const syncBtn = document.getElementById("sheetSyncBtn");
  if (syncBtn) syncBtn.classList.add("syncing");

  try {
    const targetClasses = ["6", "7", "8", "9", "10", "11", "12"];
    let allRows = [];
    let detectedTabs = 0;
    const detectedBreakdown = {};

    // Scan for separate tabs at the bottom: 'Class 6', 'Class 7', 'Class 8', etc.
    const tabPromises = targetClasses.map(async (cls) => {
      const tabNames = [`Class ${cls}`, `Class${cls}`, `Class-${cls}`, cls];
      for (const name of tabNames) {
        try {
          const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`;
          const res = await fetch(url);
          if (res.ok) {
            const csvText = await res.text();
            if (csvText && !csvText.includes("<!DOCTYPE") && csvText.trim().length > 10) {
              const rows = parseCSV(csvText);
              if (rows.length > 0) {
                rows.forEach((r) => {
                  if (!r.class && !r.grade) r.class = cls;
                });
                detectedBreakdown[cls] = rows.length;
                return rows;
              }
            }
          }
        } catch (e) {
          // ignore and continue
        }
      }
      return [];
    });

    const tabResults = await Promise.all(tabPromises);
    tabResults.forEach((rows) => {
      if (rows && rows.length > 0) {
        detectedTabs++;
        allRows.push(...rows);
      }
    });

    // Fallback: If no individual class tabs were detected, read default primary tab
    if (detectedTabs === 0) {
      const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;
      const res = await fetch(csvUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const csvText = await res.text();
      const rows = parseCSV(csvText);
      if (rows.length === 0) {
        throw new Error("No student entries detected in spreadsheet.");
      }
      allRows = rows;
    }

    if (allRows.length === 0) {
      throw new Error("No student entries found in spreadsheet.");
    }

    const newDb = buildDatabaseFromRows(allRows);
    activeExamsDatabase = newDb;
    isLiveGoogleSheet = true;
    localStorage.setItem("orbit_sheet_id", sheetId);

    const badgeText = document.getElementById("sheetStatusText");
    if (badgeText) {
      badgeText.textContent = detectedTabs > 0 
        ? `Live Sheet (${detectedTabs} Class Tabs)` 
        : "Live Google Sheet";
    }
    const badge = document.getElementById("sheetStatusBadge");
    if (badge) badge.style.borderColor = "var(--color-emerald)";

    populateExamsForClass(currentSelectedClass);

    if (showToastNotification) {
      const msg = detectedTabs > 0 
        ? `Live Sync Complete! Found ${detectedTabs} class tabs (${allRows.length} students).` 
        : `Live Sync Complete! ${allRows.length} student records loaded.`;
      showToast(msg);
    }
    return { success: true, count: allRows.length, detectedTabs, breakdown: detectedBreakdown };
  } catch (err) {
    console.warn("Google Sheet sync notice:", err);
    if (showToastNotification) {
      showToast("Sync Error: Ensure sheet sharing is set to 'Anyone with the link can view'.");
    }
    return false;
  } finally {
    if (syncBtn) syncBtn.classList.remove("syncing");
  }
}

// Live Tab Diagnostic Inspector (Previews Class Tabs and Student Counts)
async function inspectGoogleSheetTabs(sheetIdOrUrl) {
  const sheetId = extractGoogleSheetId(sheetIdOrUrl);
  const diagBox = document.getElementById("sheetDiagnosticBox");
  const chipsContainer = document.getElementById("sheetClassChips");
  const statusPill = document.getElementById("diagStatusPill");
  const inspectBtn = document.getElementById("inspectSheetBtn");

  if (!sheetId) {
    showToast("Please enter a valid Google Sheet URL first.");
    return;
  }

  if (inspectBtn) {
    inspectBtn.textContent = "Inspecting...";
    inspectBtn.style.opacity = "0.7";
  }

  if (diagBox) diagBox.classList.remove("hidden");
  if (statusPill) {
    statusPill.textContent = "Scanning Tabs...";
    statusPill.style.color = "var(--color-text)";
  }
  if (chipsContainer) {
    chipsContainer.innerHTML = `<span style="font-size:0.8rem; color:var(--color-text-muted);">Connecting to spreadsheet servers...</span>`;
  }

  try {
    const targetClasses = ["6", "7", "8", "9", "10", "11", "12"];
    let detectedList = [];

    const checkPromises = targetClasses.map(async (cls) => {
      const tabNames = [`Class ${cls}`, `Class${cls}`, `Class-${cls}`, cls];
      for (const name of tabNames) {
        try {
          const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`;
          const res = await fetch(url);
          if (res.ok) {
            const csvText = await res.text();
            if (csvText && !csvText.includes("<!DOCTYPE") && csvText.trim().length > 10) {
              const rows = parseCSV(csvText);
              if (rows.length > 0) {
                return { cls, count: rows.length, tabName: name };
              }
            }
          }
        } catch (e) {}
      }
      return null;
    });

    const results = await Promise.all(checkPromises);
    detectedList = results.filter(Boolean);

    if (chipsContainer) {
      if (detectedList.length > 0) {
        chipsContainer.innerHTML = detectedList
          .map(d => `
            <div class="class-diag-chip detected">
              <span>✓ Class ${d.cls}</span>
              <small style="opacity:0.8;">(${d.count} records)</small>
            </div>
          `)
          .join("");
        if (statusPill) {
          statusPill.textContent = `${detectedList.length} Tabs Verified ✓`;
          statusPill.style.color = "var(--color-emerald)";
        }
      } else {
        chipsContainer.innerHTML = `
          <div class="class-diag-chip">
            <span>Primary Single Tab (Default Sheet)</span>
          </div>
        `;
        if (statusPill) {
          statusPill.textContent = "Single Sheet Ready";
          statusPill.style.color = "var(--color-text)";
        }
      }
    }
  } catch (err) {
    if (statusPill) {
      statusPill.textContent = "Connection Failed";
      statusPill.style.color = "#F43F5E";
    }
    if (chipsContainer) {
      chipsContainer.innerHTML = `<span style="font-size:0.8rem; color:#F43F5E;">Could not read tabs. Ensure sheet is set to 'Anyone with the link can view'.</span>`;
    }
  } finally {
    if (inspectBtn) {
      inspectBtn.textContent = "Inspect Sheet";
      inspectBtn.style.opacity = "1";
    }
  }
}

function setupGoogleSheetSync() {
  const openModalBtn = document.getElementById("openSheetModalBtn");
  const closeModalBtn = document.getElementById("closeSheetModalBtn");
  const modal = document.getElementById("sheetConfigModal");
  const authPhase = document.getElementById("facultyAuthPhase");
  const configPhase = document.getElementById("sheetConfigPhase");

  const authForm = document.getElementById("facultyAuthForm");
  const facultyKeyInput = document.getElementById("facultyKeyInput");
  const authError = document.getElementById("facultyAuthError");
  const authErrorText = document.getElementById("facultyAuthErrorText");
  const toggleKeyBtn = document.getElementById("toggleFacultyKeyBtn");
  const lockSessionBtn = document.getElementById("lockFacultySessionBtn");

  const configForm = document.getElementById("sheetConfigForm");
  const sheetIdInput = document.getElementById("sheetIdInput");
  const inspectBtn = document.getElementById("inspectSheetBtn");
  const syncBtn = document.getElementById("sheetSyncBtn");
  const resetBtn = document.getElementById("resetMockDataBtn");

  function showPhase(phase) {
    if (phase === "auth") {
      if (authPhase) authPhase.classList.remove("hidden");
      if (configPhase) configPhase.classList.add("hidden");
      if (facultyKeyInput) {
        facultyKeyInput.value = "";
        setTimeout(() => facultyKeyInput.focus(), 100);
      }
      if (authError) authError.classList.add("hidden");
    } else {
      if (authPhase) authPhase.classList.add("hidden");
      if (configPhase) configPhase.classList.remove("hidden");
      if (sheetIdInput) {
        sheetIdInput.value = localStorage.getItem("orbit_sheet_id") || "";
        setTimeout(() => sheetIdInput.focus(), 100);
      }
    }
  }

  // Load previously saved sheet ID if any on startup
  const savedSheetId = localStorage.getItem("orbit_sheet_id");
  if (savedSheetId) {
    if (sheetIdInput) sheetIdInput.value = savedSheetId;
    fetchAndApplyGoogleSheet(savedSheetId, false);
  }

  // Toggle Password Visibility
  if (toggleKeyBtn && facultyKeyInput) {
    toggleKeyBtn.addEventListener("click", () => {
      const isPassword = facultyKeyInput.type === "password";
      facultyKeyInput.type = isPassword ? "text" : "password";
      const eyeOpen = toggleKeyBtn.querySelector(".eye-open");
      const eyeClosed = toggleKeyBtn.querySelector(".eye-closed");
      if (eyeOpen) eyeOpen.classList.toggle("hidden", isPassword);
      if (eyeClosed) eyeClosed.classList.toggle("hidden", !isPassword);
    });
  }

  // Trigger Modal Open
  if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => {
      modal.classList.remove("hidden");
      if (FacultyAuthVault.isAuthenticated()) {
        showPhase("config");
      } else {
        showPhase("auth");
      }
    });
  }

  // Close Modal
  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => {
      modal.classList.add("hidden");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  // Phase 1: Faculty Authentication Form Submit
  if (authForm) {
    authForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const keyVal = facultyKeyInput ? facultyKeyInput.value : "";
      const result = await FacultyAuthVault.verifyKey(keyVal);

      if (result.success) {
        if (authError) authError.classList.add("hidden");
        showToast("Instructor Clearance Granted ✓");
        showPhase("config");
      } else {
        if (authError && authErrorText) {
          authErrorText.textContent = result.message || "Incorrect security key. Please try again.";
          authError.classList.remove("hidden");
        }
      }
    });
  }

  // Lock Session Button
  if (lockSessionBtn) {
    lockSessionBtn.addEventListener("click", () => {
      FacultyAuthVault.logout();
      showPhase("auth");
      showToast("Faculty session locked.");
    });
  }

  // Inspect Sheet Button
  if (inspectBtn && sheetIdInput) {
    inspectBtn.addEventListener("click", () => {
      inspectGoogleSheetTabs(sheetIdInput.value.trim());
    });
  }

  // Phase 2: Save & Sync Sheet Form Submit
  if (configForm) {
    configForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const val = sheetIdInput.value.trim();
      const res = await fetchAndApplyGoogleSheet(val, true);
      if (res && res.success && modal) {
        modal.classList.add("hidden");
      }
    });
  }

  // Safe Student Refresh Data Button (Read-only sync)
  if (syncBtn) {
    syncBtn.addEventListener("click", () => {
      const activeId = localStorage.getItem("orbit_sheet_id") || (sheetIdInput ? sheetIdInput.value : "");
      if (!activeId) {
        showToast("Using default assessment records.");
      } else {
        fetchAndApplyGoogleSheet(activeId, true);
      }
    });
  }

  // Reset Data to Default
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem("orbit_sheet_id");
      activeExamsDatabase = JSON.parse(JSON.stringify(mockExamsDatabase));
      isLiveGoogleSheet = false;
      if (sheetIdInput) sheetIdInput.value = "";
      const badgeText = document.getElementById("sheetStatusText");
      if (badgeText) badgeText.textContent = "Mock / Local Data";
      const badge = document.getElementById("sheetStatusBadge");
      if (badge) badge.style.borderColor = "";
      const diagBox = document.getElementById("sheetDiagnosticBox");
      if (diagBox) diagBox.classList.add("hidden");
      populateExamsForClass(currentSelectedClass);
      if (modal) modal.classList.add("hidden");
      showToast("Reset to default local records.");
    });
  }
}

/* ==========================================================================
   FACULTY MENTORS DATA & CINEMATIC INTERACTIVE GALLERY
   ========================================================================== */
const mentorsData = [
  {
    id: "mahmud-hasan",
    index: "01",
    name: "Mahmud Hasan",
    subject: "Physics",
    designation: "Senior Physics Instructor",
    qualification: "B.Sc. in EEE",
    classes: "Classes 9–12",
    specialization: "Classical Mechanics, Electrodynamics & Board Prep",
    image: "assets/mentors/mahmud_hasan.jpg"
  },
  {
    id: "rahim-ahmed",
    index: "02",
    name: "Rahim Ahmed",
    subject: "Mathematics",
    designation: "Lead Mathematics Instructor",
    qualification: "M.Sc. in Mathematics",
    classes: "Classes 8–12",
    specialization: "Higher Mathematics & Analytical Problem Solving",
    image: "assets/mentors/rahim_ahmed.jpg"
  },
  {
    id: "nusrat-jahan",
    index: "03",
    name: "Nusrat Jahan",
    subject: "Chemistry",
    designation: "Senior Chemistry Specialist",
    qualification: "B.Sc. in Chemistry",
    classes: "Classes 9–12",
    specialization: "Organic Chemistry, Chemical Bonding & Lab Concepts",
    image: "assets/mentors/nusrat_jahan.jpg"
  },
  {
    id: "fahim-kabir",
    index: "04",
    name: "Fahim Kabir",
    subject: "English",
    designation: "Lead English Mentor",
    qualification: "M.A. in English",
    classes: "Classes 6–12",
    specialization: "Academic Grammar, Creative Writing & Comprehension",
    image: "assets/mentors/fahim_kabir.jpg"
  },
  {
    id: "sadia-islam",
    index: "05",
    name: "Sadia Islam",
    subject: "Biology",
    designation: "Senior Biology Faculty",
    qualification: "B.Sc. in Biology",
    classes: "Classes 9–12",
    specialization: "Human Physiology, Genetics & Cell Biology",
    image: "assets/mentors/sadia_islam.jpg"
  },
  {
    id: "tanvir-hassan",
    index: "06",
    name: "Tanvir Hassan",
    subject: "General Science",
    designation: "Junior Foundation Science Mentor",
    qualification: "B.Sc. in Natural Sciences",
    classes: "Classes 6–8",
    specialization: "Integrated Science & Scientific Logical Foundations",
    image: "assets/mentors/tanvir_hassan.jpg"
  }
];

function initMentorsGallery() {
  const gallery = document.getElementById("mentorsGallery");
  if (!gallery) return;

  // Render vertical panels dynamically
  gallery.innerHTML = mentorsData
    .map((m, idx) => `
      <div 
        class="mentor-panel ${idx === 0 ? 'is-active is-expanded' : ''}" 
        data-id="${m.id}" 
        data-index="${idx}"
        tabindex="0" 
        role="button" 
        aria-expanded="${idx === 0 ? 'true' : 'false'}"
        aria-label="Mentor Profile: ${m.name}, ${m.designation}, teaching ${m.classes}"
      >
        <!-- Teacher Photograph -->
        <img 
          class="mentor-img" 
          src="${m.image}" 
          alt="Professional portrait of ${m.name}, ${m.designation} at Orbit Scholar's" 
          loading="lazy" 
        />

        <!-- Ambient Overlays -->
        <div class="mentor-dark-overlay"></div>
        <div class="mentor-gradient-overlay"></div>

        <!-- Collapsed Top Coordinate Tag -->
        <div class="mentor-collapsed-top">
          <span class="mentor-index-tag">[ ${m.index} ]</span>
        </div>

        <!-- Vertical Spine Text (Desktop Collapsed State) -->
        <div class="mentor-spine">
          <span class="spine-subject">${m.subject}</span>
          <span>//</span>
          <span>${m.name}</span>
        </div>

        <!-- Bottom Subtle Preview (Desktop Collapsed State) -->
        <div class="mentor-collapsed-preview">
          <div class="mentor-preview-sub">${m.subject} • [ ${m.index} ]</div>
          <div class="mentor-preview-name">${m.name}</div>
        </div>

        <!-- Mobile Collapsed Strip Bar -->
        <div class="mentor-mobile-bar">
          <div class="mentor-mobile-left">
            <img src="${m.image}" alt="${m.name}" class="mentor-mobile-thumb" />
            <div class="mentor-mobile-titles">
              <h4>${m.name}</h4>
              <span>${m.subject} • ${m.classes}</span>
            </div>
          </div>
          <div class="mentor-mobile-toggle-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </div>
        </div>

        <!-- Expanded Editorial Teacher Information -->
        <div class="mentor-info-card">
          <div class="mentor-accent-bar"></div>
          
          <div class="mentor-subject-badge">
            <span class="mentor-subject-dot"></span>
            <span>[ ${m.index} ] // ${m.subject}</span>
          </div>

          <h3 class="mentor-name">${m.name}</h3>

          <div class="mentor-designation">${m.designation}</div>

          <div class="mentor-qualification">${m.qualification}</div>

          <div class="mentor-meta-row">
            <span class="mentor-classes-tag">${m.classes}</span>
            <span class="mentor-spec-text">${m.specialization}</span>
          </div>

          <button class="mentor-inquire-btn" data-mentor="${m.name}" data-subject="${m.subject}" aria-label="Inquire for ${m.subject} with ${m.name}">
            <span>Inquire Mentorship</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    `)
    .join("");

  const panels = gallery.querySelectorAll(".mentor-panel");

  // Interaction handlers: Desktop Hover & Focus
  panels.forEach((panel) => {
    // Hover: expand hovered panel, compress others
    panel.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) {
        panels.forEach((p) => {
          p.classList.remove("is-active");
          p.setAttribute("aria-expanded", "false");
        });
        panel.classList.add("is-active");
        panel.setAttribute("aria-expanded", "true");
        gallery.classList.add("has-active");
      }
    });

    // Keyboard focus: expand focused panel
    panel.addEventListener("focus", () => {
      panels.forEach((p) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-expanded", "false");
      });
      panel.classList.add("is-active");
      panel.setAttribute("aria-expanded", "true");
      gallery.classList.add("has-active");
    });

    // Tap / Click Handler
    panel.addEventListener("click", (e) => {
      // If user clicked the inquiry button, let the inquiry button handle it
      if (e.target.closest(".mentor-inquire-btn")) return;

      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        const isCurrentlyExpanded = panel.classList.contains("is-expanded");
        panels.forEach((p) => {
          p.classList.remove("is-expanded");
          p.setAttribute("aria-expanded", "false");
          const icon = p.querySelector(".mentor-mobile-toggle-icon svg");
          if (icon) icon.style.transform = "rotate(0deg)";
        });

        if (!isCurrentlyExpanded) {
          panel.classList.add("is-expanded");
          panel.setAttribute("aria-expanded", "true");
          const icon = panel.querySelector(".mentor-mobile-toggle-icon svg");
          if (icon) icon.style.transform = "rotate(45deg)";
        }
      } else {
        panels.forEach((p) => {
          p.classList.remove("is-active");
          p.setAttribute("aria-expanded", "false");
        });
        panel.classList.add("is-active");
        panel.setAttribute("aria-expanded", "true");
        gallery.classList.add("has-active");
      }
    });

    // Keyboard trigger (Enter or Space)
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        panel.click();
      }
    });
  });

  // When mouse leaves the entire gallery on desktop: gracefully reset
  gallery.addEventListener("mouseleave", () => {
    if (window.innerWidth > 768) {
      gallery.classList.remove("has-active");
      panels.forEach((p, idx) => {
        p.classList.remove("is-active");
        p.setAttribute("aria-expanded", idx === 0 ? "true" : "false");
      });
      if (panels[0]) panels[0].classList.add("is-active");
    }
  });

  // Inquiry Buttons on Mentor Cards
  const inquireButtons = gallery.querySelectorAll(".mentor-inquire-btn");
  const admissionModal = document.getElementById("admissionModal");
  const selectedProgramInput = document.getElementById("selectedProgramInput");

  inquireButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const mentorName = btn.dataset.mentor;
      const subject = btn.dataset.subject;
      if (selectedProgramInput) {
        selectedProgramInput.value = `${subject} Coaching — ${mentorName}`;
      }
      if (admissionModal) {
        admissionModal.classList.remove("hidden");
      }
    });
  });

  // Scroll Entrance Observer for Mentors Section
  const mentorsSection = document.getElementById("mentorsSection");
  if (mentorsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            mentorsSection.classList.add("in-view");
            if (window.gsap) {
              gsap.fromTo(
                mentorsSection.querySelectorAll(".mentors-eyebrow-row, .mentors-title, .mentors-subtitle"),
                { opacity: 0, y: 22 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" }
              );
              gsap.fromTo(
                panels,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out" }
              );
            }
            observer.unobserve(mentorsSection);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(mentorsSection);
  }

  // Hero Scroll Prompt Button
  const heroScrollBtn = document.getElementById("heroScrollBtn");
  if (heroScrollBtn && mentorsSection) {
    heroScrollBtn.addEventListener("click", (e) => {
      e.preventDefault();
      mentorsSection.scrollIntoView({ behavior: "smooth" });
    });
  }
}

// Theme Switcher (White Mode default with Dark Mode toggle)
function initThemeSwitcher() {
  const themeBtn = document.getElementById("themeToggleBtn");
  if (!themeBtn) return;

  // Restore saved theme preference, defaulting to white mode
  const savedTheme = localStorage.getItem("orbit_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }

  themeBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("orbit_theme", isDark ? "dark" : "light");
    CelestialAudio.playSoftClick();
  });
}

// Initialize Celestial Audio Toggle
function initAmbientAudio() {
  CelestialAudio.updateUI();
  const btn = document.getElementById("ambientAudioBtn");
  if (btn) {
    btn.addEventListener("click", () => {
      CelestialAudio.toggle();
    });
  }
}

// Next-Gen Liquid Glass Mouse Spotlight Reflection on Cards
function setupLiquidSpotlights() {
  const cards = document.querySelectorAll(
    ".hero-modal-card, .option-card, .filters-card, .podium-card, .table-card, .discover-hero-card, .course-card, .pillar-card, .contact-card, .mentors-gallery"
  );

  cards.forEach((card) => {
    card.classList.add("liquid-spotlight");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });
}

// Initialize Brain Loading Lottie Animation
function initBrainLottie() {
  const container = document.getElementById("brainLottie");
  if (!container) return;

  function load() {
    if (typeof lottie === "undefined") {
      setTimeout(load, 50);
      return;
    }

    container.innerHTML = "";

    try {
      const anim = lottie.loadAnimation({
        container: container,
        renderer: "svg",
        loop: true,
        autoplay: true,
        animationData: window.BRAIN_LOTTIE_DATA || undefined,
        path: window.BRAIN_LOTTIE_DATA ? undefined : "assets/brain-loading.json"
      });

      // Crop out empty margin and tag synapse/lobe layers for White & Green theme
      function adjustViewBox() {
        const svg = container.querySelector("svg");
        if (!svg) return;
        svg.setAttribute("viewBox", "305 315 240 220");

        const layerGroups = svg.querySelectorAll("svg > g");
        if (layerGroups.length > 0) {
          layerGroups[0].classList.add("brain-synapses-group");
          layerGroups[0].querySelectorAll("path").forEach(p => p.classList.add("brain-synapse"));
          for (let i = 1; i < layerGroups.length; i++) {
            layerGroups[i].classList.add("brain-lobes-group");
            layerGroups[i].querySelectorAll("path").forEach(p => p.classList.add("brain-lobe"));
          }
        }
      }

      anim.addEventListener("DOMLoaded", adjustViewBox);
      setTimeout(adjustViewBox, 50);
      setTimeout(adjustViewBox, 150);
      setTimeout(adjustViewBox, 400);
    } catch (err) {
      console.warn("Brain lottie load error:", err);
    }
  }

  load();
}

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  initThemeSwitcher();
  initAmbientAudio();
  initBrainLottie();
  initOrbitalCanvas();
  setupNavigation();
  initMentorsGallery();
  setupLiquidSpotlights();
  setupInquiryModals();
  setupGoogleSheetSync();
});
