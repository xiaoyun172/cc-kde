"use strict";
/**
 * Evidence-Driven Methodology Manager for Claude Code Chat UI
 * Implements systematic evidence collection and decision documentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.EvidenceManager = void 0;
class EvidenceManager {
    static evidence = new Map();
    static decisions = new Map();
    static bestPractices = new Map();
    static researchQueries = new Map();
    /**
     * Initialize with built-in best practices and evidence
     */
    static initialize() {
        this.loadBuiltInBestPractices();
        this.loadBuiltInEvidence();
    }
    /**
     * Collect evidence for a specific topic
     */
    static async collectEvidence(topic, domain, sources = ['documentation', 'best-practices', 'research']) {
        const queryId = this.generateQueryId();
        const query = {
            id: queryId,
            query: topic,
            domain,
            purpose: 'evidence-collection',
            results: [],
            timestamp: new Date(),
            status: 'pending'
        };
        this.researchQueries.set(queryId, query);
        // Simulate evidence collection (in real implementation, this would use APIs)
        const collectedEvidence = this.searchExistingEvidence(topic, domain);
        // Add domain-specific evidence
        const domainEvidence = this.generateDomainEvidence(topic, domain);
        collectedEvidence.push(...domainEvidence);
        query.results = collectedEvidence;
        query.status = 'completed';
        this.researchQueries.set(queryId, query);
        return collectedEvidence;
    }
    /**
     * Create a new decision record
     */
    static createDecision(title, description, context, options, evidence = []) {
        const decisionId = this.generateDecisionId();
        // Store evidence
        const evidenceIds = [];
        for (const ev of evidence) {
            this.evidence.set(ev.id, ev);
            evidenceIds.push(ev.id);
        }
        const decision = {
            id: decisionId,
            title,
            description,
            context,
            options,
            chosenOption: '',
            reasoning: '',
            evidence: evidenceIds,
            stakeholders: [],
            impact: 'medium',
            reversible: true,
            timestamp: new Date(),
            status: 'proposed'
        };
        this.decisions.set(decisionId, decision);
        return decision;
    }
    /**
     * Make a decision with evidence-based reasoning
     */
    static makeDecision(decisionId, chosenOptionId, reasoning, additionalEvidence = []) {
        const decision = this.decisions.get(decisionId);
        if (!decision) {
            return null;
        }
        // Add additional evidence
        for (const ev of additionalEvidence) {
            this.evidence.set(ev.id, ev);
            decision.evidence.push(ev.id);
        }
        decision.chosenOption = chosenOptionId;
        decision.reasoning = reasoning;
        decision.status = 'approved';
        decision.timestamp = new Date();
        this.decisions.set(decisionId, decision);
        return decision;
    }
    /**
     * Get best practices for a domain
     */
    static getBestPractices(domain) {
        return Array.from(this.bestPractices.values())
            .filter(bp => bp.domain === domain || bp.applicability.includes(domain));
    }
    /**
     * Generate evidence-based recommendation
     */
    static generateRecommendation(topic, domain, context) {
        const evidence = this.searchExistingEvidence(topic, domain);
        const bestPractices = this.getBestPractices(domain);
        let recommendation = `EVIDENCE-BASED RECOMMENDATION: ${topic}\n\n`;
        recommendation += `CONTEXT:\n${context}\n\n`;
        if (bestPractices.length > 0) {
            recommendation += `APPLICABLE BEST PRACTICES:\n`;
            bestPractices.slice(0, 3).forEach((bp, i) => {
                recommendation += `${i + 1}. ${bp.title}\n`;
                recommendation += `   ${bp.description}\n`;
                recommendation += `   Rationale: ${bp.rationale}\n\n`;
            });
        }
        if (evidence.length > 0) {
            recommendation += `SUPPORTING EVIDENCE:\n`;
            evidence.slice(0, 5).forEach((ev, i) => {
                recommendation += `${i + 1}. ${ev.title} (${ev.credibility} credibility)\n`;
                recommendation += `   Source: ${ev.source}\n`;
                recommendation += `   ${ev.content.substring(0, 200)}...\n\n`;
            });
        }
        recommendation += `RECOMMENDATION:\n`;
        recommendation += `Based on the evidence and best practices above, the recommended approach is to:\n`;
        recommendation += `1. Follow established patterns from authoritative sources\n`;
        recommendation += `2. Implement proven solutions with documented success\n`;
        recommendation += `3. Consider the specific context and constraints\n`;
        recommendation += `4. Plan for measurement and validation\n\n`;
        recommendation += `IMPLEMENTATION NOTES:\n`;
        recommendation += `• Validate assumptions with stakeholders\n`;
        recommendation += `• Implement incrementally with feedback loops\n`;
        recommendation += `• Document decisions and rationale\n`;
        recommendation += `• Plan for monitoring and adjustment\n`;
        return recommendation;
    }
    /**
     * Search existing evidence
     */
    static searchExistingEvidence(topic, domain) {
        const topicLower = topic.toLowerCase();
        const domainLower = domain.toLowerCase();
        return Array.from(this.evidence.values())
            .filter(ev => ev.title.toLowerCase().includes(topicLower) ||
            ev.content.toLowerCase().includes(topicLower) ||
            ev.tags.some(tag => tag.toLowerCase().includes(topicLower)) ||
            ev.tags.some(tag => tag.toLowerCase().includes(domainLower)))
            .sort((a, b) => b.relevance - a.relevance);
    }
    /**
     * Generate domain-specific evidence
     */
    static generateDomainEvidence(topic, domain) {
        const evidence = [];
        // Security domain evidence
        if (domain === 'security') {
            evidence.push({
                id: this.generateEvidenceId(),
                type: 'best-practice',
                source: 'OWASP',
                title: 'OWASP Security Guidelines',
                content: 'Industry-standard security practices for web applications including input validation, authentication, and authorization.',
                url: 'https://owasp.org',
                credibility: 'authoritative',
                relevance: 95,
                timestamp: new Date(),
                tags: ['security', 'web', 'guidelines']
            });
        }
        // Performance domain evidence
        if (domain === 'performance') {
            evidence.push({
                id: this.generateEvidenceId(),
                type: 'benchmark',
                source: 'Web Vitals',
                title: 'Core Web Vitals Metrics',
                content: 'Google\'s Core Web Vitals provide measurable metrics for user experience including LCP, FID, and CLS.',
                url: 'https://web.dev/vitals',
                credibility: 'authoritative',
                relevance: 90,
                timestamp: new Date(),
                tags: ['performance', 'metrics', 'user-experience']
            });
        }
        // Architecture domain evidence
        if (domain === 'architecture') {
            evidence.push({
                id: this.generateEvidenceId(),
                type: 'documentation',
                source: 'Martin Fowler',
                title: 'Microservices Architecture Patterns',
                content: 'Comprehensive guide to microservices patterns including service decomposition, data management, and communication.',
                url: 'https://martinfowler.com/microservices',
                credibility: 'authoritative',
                relevance: 85,
                timestamp: new Date(),
                tags: ['architecture', 'microservices', 'patterns']
            });
        }
        return evidence;
    }
    /**
     * Load built-in best practices
     */
    static loadBuiltInBestPractices() {
        // Security best practices
        this.bestPractices.set('security-input-validation', {
            id: 'security-input-validation',
            domain: 'security',
            title: 'Input Validation and Sanitization',
            description: 'Always validate and sanitize user input to prevent injection attacks',
            rationale: 'Input validation is the first line of defense against many security vulnerabilities including SQL injection, XSS, and command injection.',
            implementation: [
                'Validate input on both client and server side',
                'Use parameterized queries for database operations',
                'Sanitize output based on context (HTML, URL, etc.)',
                'Implement strict type checking',
                'Use allow-lists rather than deny-lists'
            ],
            antipatterns: [
                'Trusting client-side validation only',
                'Using string concatenation for SQL queries',
                'Insufficient output encoding',
                'Overly permissive input acceptance'
            ],
            evidence: [],
            sources: ['OWASP', 'SANS', 'NIST'],
            applicability: ['web', 'api', 'database'],
            lastUpdated: new Date()
        });
        // Performance best practices
        this.bestPractices.set('performance-caching', {
            id: 'performance-caching',
            domain: 'performance',
            title: 'Implement Multi-Level Caching Strategy',
            description: 'Use appropriate caching strategies at different levels to improve performance',
            rationale: 'Caching reduces latency, decreases server load, and improves user experience by serving frequently accessed data from faster storage.',
            implementation: [
                'Browser caching with appropriate cache headers',
                'CDN for static assets',
                'Application-level caching for computed results',
                'Database query result caching',
                'In-memory caching for hot data'
            ],
            antipatterns: [
                'No cache invalidation strategy',
                'Caching everything without analysis',
                'Ignoring cache coherency',
                'Over-caching dynamic content'
            ],
            evidence: [],
            sources: ['Google Web Fundamentals', 'High Performance Web Sites', 'CDN providers'],
            applicability: ['web', 'api', 'mobile'],
            lastUpdated: new Date()
        });
    }
    /**
     * Load built-in evidence
     */
    static loadBuiltInEvidence() {
        // Add some foundational evidence
        this.evidence.set('owasp-top10', {
            id: 'owasp-top10',
            type: 'documentation',
            source: 'OWASP',
            title: 'OWASP Top 10 Web Application Security Risks',
            content: 'The OWASP Top 10 is a standard awareness document for developers and web application security.',
            url: 'https://owasp.org/www-project-top-ten/',
            credibility: 'authoritative',
            relevance: 100,
            timestamp: new Date(),
            tags: ['security', 'web', 'vulnerabilities']
        });
    }
    /**
     * Generate unique IDs
     */
    static generateEvidenceId() {
        return `evidence-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    static generateDecisionId() {
        return `decision-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    static generateQueryId() {
        return `query-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}
exports.EvidenceManager = EvidenceManager;
// Initialize built-in data
EvidenceManager.initialize();
//# sourceMappingURL=EvidenceManager.js.map