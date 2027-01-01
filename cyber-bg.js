/**
 * Firewall Turret - Cyber Background Animation Engine
 * Creates a high-performance, dark futuristic cybersecurity canvas background
 * featuring an animated network mesh, data packet pulses, cyber grid,
 * and floating security telemetry/binary streams with subtle parallax.
 */

(function () {
  'use strict';

  // Customizable runtime configuration parameters
  window.CyberBgConfig = {
    speed: 1.0,               // Speed multiplier (e.g. 0.5 for slower, 1.5 for faster)
    glowIntensity: 1.0,       // Neon glow intensity (0.5 to 2.0)
    particleCount: 42,        // Floating network defense nodes
    gridOpacity: 0.16,        // Cyber grid opacity
    binaryOpacity: 0.13,      // Binary / hex telemetry streams opacity
    connectionDistance: 135,  // Connection radius between nodes (px)
    enableParallax: true,     // Interactive mouse parallax depth
  };

  const canvas = document.getElementById('cyber-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let isTabActive = true;

  // Parallax target and smoothed current offsets
  let mouseX = 0;
  let mouseY = 0;
  let targetParallaxX = 0;
  let targetParallaxY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  // Cybersecurity telemetry words for slow digital streams
  const CYBER_TOKENS = [
    '0101', '1010', '0x7F', 'SYN', 'ACK', 'TLS_v1.3', 'ALLOW', 'DROP',
    'PORT:443', 'SHA256', '0x9C', 'PACKET_IN', 'FILTER_PASS', 'BUFFER_OK',
    'ETH0', '192.168.1.1', 'CIPHER_GCM', 'RULE_MATCH', '0xFF', 'TOKEN_VALID'
  ];

  // Colors
  const COLOR_CYAN = '0, 240, 255';
  const COLOR_TEAL = '79, 209, 197';
  const COLOR_BLUE = '0, 140, 255';
  const COLOR_AMBER = '242, 166, 90';

  // Network Nodes
  const nodes = [];
  // Moving packet pulses along connected lines
  const dataPulses = [];
  // Vertical / floating telemetry streams
  const streams = [];

  class NetworkNode {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : (Math.random() < 0.5 ? -10 : height + 10);
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = 1.6 + Math.random() * 2.2;
      this.baseAlpha = 0.35 + Math.random() * 0.45;
      this.pulseSpeed = 0.02 + Math.random() * 0.03;
      this.pulsePhase = Math.random() * Math.PI * 2;
      this.color = Math.random() > 0.25 ? COLOR_CYAN : (Math.random() > 0.5 ? COLOR_TEAL : COLOR_BLUE);
      this.depth = 0.5 + Math.random() * 0.8; // for parallax layer separation
    }

    update(dt) {
      const speed = window.CyberBgConfig.speed;
      this.x += this.vx * speed * dt;
      this.y += this.vy * speed * dt;
      this.pulsePhase += this.pulseSpeed * speed * dt;

      // Wrap around edges with slight padding
      if (this.x < -20) this.x = width + 20;
      if (this.x > width + 20) this.x = -20;
      if (this.y < -20) this.y = height + 20;
      if (this.y > height + 20) this.y = -20;
    }

    draw(ctx, offsetX, offsetY) {
      const glow = window.CyberBgConfig.glowIntensity;
      const alpha = Math.min(1, Math.max(0.1, this.baseAlpha + Math.sin(this.pulsePhase) * 0.25));
      const px = this.x + offsetX * this.depth;
      const py = this.y + offsetY * this.depth;

      // Glowing outer halo
      if (glow > 0.5) {
        ctx.beginPath();
        ctx.arc(px, py, this.radius * (1.8 + 0.5 * Math.sin(this.pulsePhase)), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${alpha * 0.25 * glow})`;
        ctx.fill();
      }

      // Solid core
      ctx.beginPath();
      ctx.arc(px, py, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color}, ${alpha})`;
      ctx.fill();
    }
  }

  class TelemetryStream {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -30;
      this.vy = 0.25 + Math.random() * 0.5;
      this.token = CYBER_TOKENS[Math.floor(Math.random() * CYBER_TOKENS.length)];
      this.alpha = 0.08 + Math.random() * 0.15;
      this.depth = 0.3 + Math.random() * 0.4;
      this.fontSize = 10 + Math.floor(Math.random() * 3);
    }

    update(dt) {
      const speed = window.CyberBgConfig.speed;
      this.y += this.vy * speed * dt;
      if (this.y > height + 40) {
        this.reset(false);
      }
    }

    draw(ctx, offsetX, offsetY) {
      const cfgAlpha = window.CyberBgConfig.binaryOpacity;
      const effectiveAlpha = this.alpha * (cfgAlpha / 0.13);
      if (effectiveAlpha <= 0.01) return;

      const px = this.x + offsetX * this.depth;
      const py = this.y + offsetY * this.depth;

      ctx.save();
      ctx.font = `${this.fontSize}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = `rgba(${COLOR_CYAN}, ${effectiveAlpha})`;
      ctx.fillText(this.token, px, py);
      ctx.restore();
    }
  }

  function initElements() {
    nodes.length = 0;
    streams.length = 0;
    dataPulses.length = 0;

    const count = window.CyberBgConfig.particleCount || 40;
    for (let i = 0; i < count; i++) {
      nodes.push(new NetworkNode());
    }

    const streamCount = Math.max(12, Math.floor(width / 75));
    for (let i = 0; i < streamCount; i++) {
      streams.push(new TelemetryStream());
    }
  }

  function spawnDataPulse(n1, n2) {
    if (dataPulses.length > 18) return; // limit active pulses
    dataPulses.push({
      fromNode: n1,
      toNode: n2,
      progress: 0,
      speed: 0.012 + Math.random() * 0.018,
      color: Math.random() > 0.4 ? COLOR_CYAN : COLOR_TEAL,
      size: 2.2 + Math.random() * 1.5,
    });
  }

  // Draw perspective / cyber defense grid at bottom
  let gridOffset = 0;
  function drawCyberGrid(ctx, offsetX, offsetY) {
    const gridOpacity = window.CyberBgConfig.gridOpacity;
    if (gridOpacity <= 0.01) return;

    ctx.save();
    const horizon = height * 0.62;
    const bottom = height;
    const gridHeight = bottom - horizon;

    // Moving scan lines (horizontal)
    const lineSpacing = 36;
    gridOffset = (gridOffset + 0.3 * window.CyberBgConfig.speed) % lineSpacing;

    ctx.strokeStyle = `rgba(${COLOR_CYAN}, ${gridOpacity * 0.55})`;
    ctx.lineWidth = 1;

    for (let y = horizon; y <= bottom; y += lineSpacing) {
      const perspectiveProgress = (y - horizon) / gridHeight;
      const alpha = perspectiveProgress * perspectiveProgress * gridOpacity;
      ctx.strokeStyle = `rgba(${COLOR_CYAN}, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, y + (gridOffset * perspectiveProgress));
      ctx.lineTo(width, y + (gridOffset * perspectiveProgress));
      ctx.stroke();
    }

    // Perspective lines radiating outward
    const vpX = (width / 2) + (offsetX * 0.5);
    const numCols = Math.max(14, Math.floor(width / 70));
    for (let i = 0; i <= numCols; i++) {
      const bottomX = (i / numCols) * width * 1.3 - (width * 0.15);
      const alpha = gridOpacity * 0.45;
      ctx.strokeStyle = `rgba(${COLOR_TEAL}, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(vpX, horizon);
      ctx.lineTo(bottomX, bottom);
      ctx.stroke();
    }

    // Horizon glowing boundary line
    const glow = window.CyberBgConfig.glowIntensity;
    ctx.strokeStyle = `rgba(${COLOR_CYAN}, ${0.35 * glow})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    ctx.lineTo(width, horizon);
    ctx.stroke();

    ctx.restore();
  }

  // Subtle ambient glowing orbs in the background
  let ambientPhase = 0;
  function drawAmbientGlows(ctx) {
    ambientPhase += 0.008 * window.CyberBgConfig.speed;
    const glow = window.CyberBgConfig.glowIntensity;

    const g1 = ctx.createRadialGradient(
      width * 0.22, height * 0.32, 20,
      width * 0.22, height * 0.32, width * 0.45
    );
    const a1 = (0.05 + 0.02 * Math.sin(ambientPhase)) * glow;
    g1.addColorStop(0, `rgba(${COLOR_CYAN}, ${a1})`);
    g1.addColorStop(1, 'rgba(4, 9, 20, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(
      width * 0.78, height * 0.68, 20,
      width * 0.78, height * 0.68, width * 0.42
    );
    const a2 = (0.045 + 0.02 * Math.cos(ambientPhase * 0.8)) * glow;
    g2.addColorStop(0, `rgba(${COLOR_BLUE}, ${a2})`);
    g2.addColorStop(1, 'rgba(4, 9, 20, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    initElements();
  }

  let lastTime = performance.now();

  function animate(now) {
    if (!isTabActive) {
      animationFrameId = requestAnimationFrame(animate);
      return;
    }

    const dt = Math.min((now - lastTime) / 16.666, 2.5); // normalized ~60fps step
    lastTime = now;

    // Smooth parallax lerp
    if (window.CyberBgConfig.enableParallax) {
      parallaxX += (targetParallaxX - parallaxX) * 0.04;
      parallaxY += (targetParallaxY - parallaxY) * 0.04;
    } else {
      parallaxX = 0;
      parallaxY = 0;
    }

    // 1. Clear & draw dark futuristic cyber backdrop
    ctx.fillStyle = '#040914';
    ctx.fillRect(0, 0, width, height);

    // 2. Ambient glowing atmospheric lights
    drawAmbientGlows(ctx);

    // 3. Cyber perspective grid
    drawCyberGrid(ctx, parallaxX, parallaxY);

    // 4. Subtle background binary / telemetry streams
    for (let i = 0; i < streams.length; i++) {
      streams[i].update(dt);
      streams[i].draw(ctx, parallaxX, parallaxY);
    }

    // 5. Update and link network defense nodes
    const maxDist = window.CyberBgConfig.connectionDistance;
    const glow = window.CyberBgConfig.glowIntensity;

    for (let i = 0; i < nodes.length; i++) {
      nodes[i].update(dt);
    }

    // Draw network connection lines
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      const p1x = n1.x + parallaxX * n1.depth;
      const p1y = n1.y + parallaxY * n1.depth;

      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const p2x = n2.x + parallaxX * n2.depth;
        const p2y = n2.y + parallaxY * n2.depth;

        const dx = p1x - p2x;
        const dy = p1y - p2y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const proximityAlpha = (1 - dist / maxDist) * 0.28 * glow;
          ctx.strokeStyle = `rgba(${COLOR_CYAN}, ${proximityAlpha})`;
          ctx.beginPath();
          ctx.moveTo(p1x, p1y);
          ctx.lineTo(p2x, p2y);
          ctx.stroke();

          // Occasionally spawn a travelling packet pulse along this active link
          if (Math.random() < 0.0007 * window.CyberBgConfig.speed) {
            spawnDataPulse(n1, n2);
          }
        }
      }
    }

    // 6. Draw moving data packet pulses
    for (let k = dataPulses.length - 1; k >= 0; k--) {
      const pulse = dataPulses[k];
      pulse.progress += pulse.speed * window.CyberBgConfig.speed * dt;

      if (pulse.progress >= 1) {
        dataPulses.splice(k, 1);
        continue;
      }

      const p1x = pulse.fromNode.x + parallaxX * pulse.fromNode.depth;
      const p1y = pulse.fromNode.y + parallaxY * pulse.fromNode.depth;
      const p2x = pulse.toNode.x + parallaxX * pulse.toNode.depth;
      const p2y = pulse.toNode.y + parallaxY * pulse.toNode.depth;

      const px = p1x + (p2x - p1x) * pulse.progress;
      const py = p1y + (p2y - p1y) * pulse.progress;

      // Pulse particle
      ctx.beginPath();
      ctx.arc(px, py, pulse.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pulse.color}, ${0.85 * glow})`;
      ctx.fill();

      // Outer glow for pulse
      ctx.beginPath();
      ctx.arc(px, py, pulse.size * 2.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${pulse.color}, ${0.3 * glow})`;
      ctx.fill();
    }

    // 7. Draw the nodes
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].draw(ctx, parallaxX, parallaxY);
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Interactive mouse move for 3D parallax depth
  window.addEventListener('mousemove', (e) => {
    if (!window.CyberBgConfig.enableParallax) return;
    const centerX = width / 2;
    const centerY = height / 2;
    targetParallaxX = ((e.clientX - centerX) / centerX) * 24;
    targetParallaxY = ((e.clientY - centerY) / centerY) * 24;
  }, { passive: true });

  // Handle mobile touch orientation/drift
  window.addEventListener('touchmove', (e) => {
    if (!window.CyberBgConfig.enableParallax || !e.touches[0]) return;
    const t = e.touches[0];
    const centerX = width / 2;
    const centerY = height / 2;
    targetParallaxX = ((t.clientX - centerX) / centerX) * 16;
    targetParallaxY = ((t.clientY - centerY) / centerY) * 16;
  }, { passive: true });

  // Handle visibility changes to save resources when tab is hidden
  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive) {
      lastTime = performance.now();
    }
  });

  // Handle window resize with debouncing
  let resizeTimeout = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 120);
  });

  // Init and kick off loop
  resizeCanvas();
  animationFrameId = requestAnimationFrame(animate);

})();
