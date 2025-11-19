// Otimizador Automático para Mobile
// Detecta dispositivo e ajusta performance automaticamente

class MobileOptimizer {
    constructor() {
        this.isMobile = false;
        this.isLowEnd = false;
        this.deviceType = 'desktop';
        this.performanceLevel = 'high';
        
        this.init();
    }

    init() {
        this.detectDevice();
        this.detectPerformance();
        this.applyOptimizations();
        this.setupOrientationHandler();
    }

    detectDevice() {
        // Detectar se é mobile
        const userAgent = navigator.userAgent.toLowerCase();
        const mobileKeywords = ['android', 'webos', 'iphone', 'ipad', 'ipod', 'blackberry', 'windows phone'];
        
        this.isMobile = mobileKeywords.some(keyword => userAgent.includes(keyword)) || 
                       window.innerWidth <= 768 ||
                       ('ontouchstart' in window);

        // Detectar tipo específico
        if (userAgent.includes('ipad') || (userAgent.includes('mac') && 'ontouchstart' in window)) {
            this.deviceType = 'tablet';
        } else if (this.isMobile) {
            this.deviceType = 'mobile';
        }

        console.log(`[MobileOptimizer] Dispositivo detectado: ${this.deviceType}`);
    }

    detectPerformance() {
        // Detectar capacidade do dispositivo
        const cores = navigator.hardwareConcurrency || 2;
        const memory = navigator.deviceMemory || 2; // GB
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        
        // Classificar performance
        if (cores <= 2 || memory <= 2) {
            this.isLowEnd = true;
            this.performanceLevel = 'low';
        } else if (cores <= 4 || memory <= 4) {
            this.performanceLevel = 'medium';
        } else {
            this.performanceLevel = 'high';
        }

        // Ajustar baseado na conexão
        if (connection) {
            const slowConnections = ['slow-2g', '2g', '3g'];
            if (slowConnections.includes(connection.effectiveType)) {
                this.performanceLevel = 'low';
                this.isLowEnd = true;
            }
        }

        // Mobile sempre considera performance reduzida
        if (this.isMobile && this.performanceLevel === 'high') {
            this.performanceLevel = 'medium';
        }

        console.log(`[MobileOptimizer] Nível de performance: ${this.performanceLevel}`);
        console.log(`[MobileOptimizer] Cores: ${cores}, Memória: ${memory}GB`);
    }

    applyOptimizations() {
        const body = document.body;
        
        // Aplicar classe baseada no dispositivo
        body.classList.add(`device-${this.deviceType}`);
        body.classList.add(`performance-${this.performanceLevel}`);

        if (this.isMobile) {
            this.optimizeForMobile();
        }

        if (this.isLowEnd) {
            this.optimizeForLowEnd();
        }

        // Otimizar galáxia baseado na performance
        this.optimizeGalaxy();
    }

    optimizeForMobile() {
        console.log('[MobileOptimizer] Aplicando otimizações para mobile...');
        
        const body = document.body;
        
        // Reduzir animações complexas
        const galaxyContainer = document.querySelector('.galaxy-container');
        if (galaxyContainer) {
            galaxyContainer.classList.add('mobile-optimized');
        }

        // Simplificar estrelas
        const stars4 = document.querySelector('.stars4');
        const stars5 = document.querySelector('.stars5');
        if (stars4) stars4.style.display = 'none';
        if (stars5) stars5.style.display = 'none';

        // Reduzir blur da nebulosa
        const nebula = document.querySelector('.nebula');
        if (nebula) {
            nebula.style.filter = 'blur(1px)';
            nebula.style.opacity = '0.4';
        }

        // Simplificar anéis da galáxia
        const rings = document.querySelectorAll('.galaxy-ring');
        rings.forEach(ring => {
            ring.style.boxShadow = '0 0 15px currentColor';
            ring.style.filter = 'brightness(1)';
        });

        // Reduzir sombras do núcleo
        const core = document.querySelector('.galaxy-core');
        if (core) {
            core.style.boxShadow = '0 0 40px rgba(196, 132, 252, 0.8), 0 0 60px rgba(147, 51, 234, 0.6)';
            core.style.filter = 'brightness(1.2)';
        }

        // Desabilitar will-change para economizar memória
        document.querySelectorAll('[style*="will-change"]').forEach(el => {
            el.style.willChange = 'auto';
        });
    }

    optimizeForLowEnd() {
        console.log('[MobileOptimizer] Aplicando otimizações para dispositivos de baixo desempenho...');
        
        // Reduzir ainda mais as animações
        const galaxyContainer = document.querySelector('.galaxy-container');
        if (galaxyContainer) {
            galaxyContainer.classList.add('low-end-optimized');
        }

        // Remover camadas extras de estrelas
        const stars3 = document.querySelector('.stars3');
        if (stars3) stars3.style.display = 'none';

        // Simplificar nebulosa
        const nebula = document.querySelector('.nebula');
        if (nebula) {
            nebula.style.animation = 'none';
            nebula.style.opacity = '0.3';
        }

        // Simplificar rotação da galáxia
        const galaxy3d = document.querySelector('.galaxy-3d');
        if (galaxy3d) {
            galaxy3d.style.animation = 'galaxyRotateSimple 60s linear infinite';
        }

        // Remover um anel
        const ring3 = document.querySelector('.ring3');
        if (ring3) ring3.style.display = 'none';
    }

    optimizeGalaxy() {
        // Adicionar estilos dinâmicos baseados na performance
        const style = document.createElement('style');
        style.id = 'mobile-optimizer-styles';
        
        let css = `
            /* Otimizações Mobile */
            .device-mobile .galaxy-container,
            .device-tablet .galaxy-container {
                transform: translateZ(0);
                -webkit-transform: translateZ(0);
                backface-visibility: hidden;
                -webkit-backface-visibility: hidden;
            }

            .device-mobile .galaxy-3d,
            .device-tablet .galaxy-3d {
                width: 400px;
                height: 400px;
            }

            .device-mobile .galaxy-core {
                width: 80px;
                height: 80px;
            }

            /* Performance baixa */
            .performance-low .stars,
            .performance-low .stars2 {
                animation-duration: 120s !important;
            }

            .performance-low .galaxy-3d {
                animation-duration: 90s !important;
            }

            .performance-low .nebula {
                animation: none !important;
                opacity: 0.2 !important;
            }

            /* Performance média */
            .performance-medium .stars,
            .performance-medium .stars2,
            .performance-medium .stars3 {
                animation-duration: 100s !important;
            }

            .performance-medium .galaxy-3d {
                animation-duration: 60s !important;
            }

            /* Animação simplificada para dispositivos fracos */
            @keyframes galaxyRotateSimple {
                0% {
                    transform: translate(-50%, -50%) rotateX(60deg) rotateZ(0deg);
                }
                100% {
                    transform: translate(-50%, -50%) rotateX(60deg) rotateZ(360deg);
                }
            }

            /* Otimizações para modo apresentação mobile */
            .device-mobile.presentation-mode .galaxy-container,
            .device-tablet.presentation-mode .galaxy-container {
                opacity: 0.5;
            }

            .device-mobile.presentation-mode .stars3,
            .device-mobile.presentation-mode .stars4,
            .device-mobile.presentation-mode .stars5 {
                display: none !important;
            }

            /* Melhorar touch targets no mobile */
            .device-mobile .presentation-nav button,
            .device-tablet .presentation-nav button {
                min-width: 60px;
                min-height: 60px;
                font-size: 1.5rem;
            }

            .device-mobile .progress-dot,
            .device-tablet .progress-dot {
                width: 16px !important;
                height: 16px !important;
                margin: 0 8px !important;
            }

            /* Otimizar transições no mobile */
            .device-mobile .slide,
            .device-tablet .slide {
                transition: opacity 0.2s ease !important;
            }

            /* Reduzir motion no mobile */
            @media (prefers-reduced-motion: reduce) {
                .galaxy-container * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            }
        `;

        style.textContent = css;
        document.head.appendChild(style);
    }

    setupOrientationHandler() {
        // Detectar mudanças de orientação
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleOrientationChange();
            }, 100);
        });

        // Também detectar resize
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.handleOrientationChange();
            }, 250);
        });
    }

    handleOrientationChange() {
        const isLandscape = window.innerWidth > window.innerHeight;
        const body = document.body;

        console.log(`[MobileOptimizer] Orientação: ${isLandscape ? 'Paisagem' : 'Retrato'}`);

        // Ajustar galáxia baseado na orientação
        const galaxy3d = document.querySelector('.galaxy-3d');
        if (galaxy3d && this.isMobile) {
            if (isLandscape) {
                galaxy3d.style.width = '350px';
                galaxy3d.style.height = '350px';
            } else {
                galaxy3d.style.width = '400px';
                galaxy3d.style.height = '400px';
            }
        }

        // Ajustar layout do modo apresentação
        if (body.classList.contains('presentation-mode')) {
            this.optimizePresentationForOrientation(isLandscape);
        }
    }

    optimizePresentationForOrientation(isLandscape) {
        const progressContainer = document.querySelector('.progress-container');
        const presentationNav = document.querySelector('.presentation-nav');

        if (isLandscape && this.isMobile) {
            // Em paisagem, reduzir ainda mais os efeitos
            const galaxyContainer = document.querySelector('.galaxy-container');
            if (galaxyContainer) {
                galaxyContainer.style.opacity = '0.3';
            }

            // Ajustar controles
            if (progressContainer) {
                progressContainer.style.padding = '10px';
            }
        } else {
            // Em retrato, restaurar
            const galaxyContainer = document.querySelector('.galaxy-container');
            if (galaxyContainer && body.classList.contains('presentation-mode')) {
                galaxyContainer.style.opacity = '0.5';
            }
        }
    }

    // Método público para forçar otimização
    forceOptimize(level) {
        this.performanceLevel = level;
        this.applyOptimizations();
    }

    // Método para obter informações do dispositivo
    getDeviceInfo() {
        return {
            isMobile: this.isMobile,
            isLowEnd: this.isLowEnd,
            deviceType: this.deviceType,
            performanceLevel: this.performanceLevel
        };
    }
}

// Inicializar automaticamente quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.mobileOptimizer = new MobileOptimizer();
    });
} else {
    window.mobileOptimizer = new MobileOptimizer();
}


