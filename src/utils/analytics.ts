// Sistema de Analytics e Tracking
export interface AnalyticsEvent {
  event: string;
  category: string;
  action: string;
  label?: string;
  value?: number;
  userId?: string;
  commerceId?: string;
  timestamp: number;
}

export interface LeadData {
  id: string;
  name: string;
  email: string;
  phone: string;
  commerceId: string;
  commerceName: string;
  category: string;
  source: 'search' | 'category' | 'promotion' | 'direct' | 'home';
  action: 'call' | 'whatsapp' | 'email' | 'website' | 'maps' | 'contact_form';
  timestamp: number;
  converted: boolean;
}

class Analytics {
  private events: AnalyticsEvent[] = [];
  private leads: LeadData[] = [];
  private sessionId: string;
  private userId: string;

  constructor() {
    this.sessionId = this.generateId();
    this.userId = this.getUserId();
    this.initializeTracking();
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private getUserId(): string {
    let userId = localStorage.getItem('guia_user_id');
    if (!userId) {
      userId = this.generateId();
      localStorage.setItem('guia_user_id', userId);
    }
    return userId;
  }

  private initializeTracking(): void {
    // Track page views
    this.trackPageView();
    
    // Track session duration
    window.addEventListener('beforeunload', () => {
      this.trackEvent('session', 'end', 'session_duration', Date.now());
    });

    // Track scroll depth
    this.trackScrollDepth();
  }

  // Tracking de eventos principais
  trackEvent(category: string, action: string, label?: string, value?: number, commerceId?: string): void {
    const event: AnalyticsEvent = {
      event: `${category}_${action}`,
      category,
      action,
      label,
      value,
      userId: this.userId,
      commerceId,
      timestamp: Date.now()
    };

    this.events.push(event);
    this.sendToAnalytics(event);
    
    // Store in localStorage for persistence
    this.saveToStorage();
  }

  // Tracking específico para comércios
  trackCommerceInteraction(commerceId: string, commerceName: string, action: string, source: string): void {
    this.trackEvent('commerce', action, commerceName, 1, commerceId);
    
    // Se for uma ação de contato, criar lead
    if (['call', 'whatsapp', 'email', 'website', 'maps'].includes(action)) {
      this.createLead(commerceId, commerceName, action as any, source as any);
    }
  }

  // Criação de leads
  private createLead(commerceId: string, commerceName: string, action: LeadData['action'], source: LeadData['source']): void {
    const lead: LeadData = {
      id: this.generateId(),
      name: '', // Será preenchido pelo formulário se houver
      email: '',
      phone: '',
      commerceId,
      commerceName,
      category: this.getCommerceCategory(commerceId),
      source,
      action,
      timestamp: Date.now(),
      converted: false
    };

    this.leads.push(lead);
    this.saveToStorage();
    
    // Enviar para servidor/webhook
    this.sendLeadToServer(lead);
  }

  // Tracking de busca
  trackSearch(query: string, results: number): void {
    this.trackEvent('search', 'query', query, results);
  }

  // Tracking de categorias
  trackCategoryView(categoryId: string, categoryName: string): void {
    this.trackEvent('category', 'view', categoryName, 1);
  }

  // Tracking de promoções
  trackPromotionView(promotionId: string, commerceId: string): void {
    this.trackEvent('promotion', 'view', promotionId, 1, commerceId);
  }

  trackPromotionClick(promotionId: string, commerceId: string): void {
    this.trackEvent('promotion', 'click', promotionId, 1, commerceId);
  }

  // Page views
  private trackPageView(): void {
    const page = window.location.pathname;
    this.trackEvent('page', 'view', page);
  }

  // Scroll depth tracking
  private trackScrollDepth(): void {
    let maxScroll = 0;
    const trackingPoints = [25, 50, 75, 100];
    
    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round(
        (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
      );
      
      trackingPoints.forEach(point => {
        if (scrollPercent >= point && maxScroll < point) {
          maxScroll = point;
          this.trackEvent('scroll', 'depth', `${point}%`, point);
        }
      });
    });
  }

  // Funções auxiliares
  private getCommerceCategory(commerceId: string): string {
    // Implementar lógica para buscar categoria do comércio
    return 'unknown';
  }

  private saveToStorage(): void {
    localStorage.setItem('guia_analytics_events', JSON.stringify(this.events.slice(-100))); // Manter apenas os últimos 100
    localStorage.setItem('guia_leads', JSON.stringify(this.leads));
  }

  private sendToAnalytics(event: AnalyticsEvent): void {
    // Integração com Google Analytics, Facebook Pixel, etc.
    if (typeof gtag !== 'undefined') {
      gtag('event', event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        custom_parameter_commerce_id: event.commerceId,
        custom_parameter_user_id: event.userId
      });
    }

    // Enviar para servidor próprio
    this.sendToServer(event);
  }

  private sendToServer(event: AnalyticsEvent): void {
    // Implementar envio para servidor/API
    fetch('/api/analytics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event)
    }).catch(error => {
      console.log('Analytics error:', error);
    });
  }

  private sendLeadToServer(lead: LeadData): void {
    // Webhook para CRM/Email Marketing
    fetch('/api/leads', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(lead)
    }).catch(error => {
      console.log('Lead error:', error);
    });
  }

  // Métodos públicos para relatórios
  getEvents(): AnalyticsEvent[] {
    return this.events;
  }

  getLeads(): LeadData[] {
    return this.leads;
  }

  getTopCommerces(): { commerceId: string; interactions: number }[] {
    const commerceStats = this.events
      .filter(e => e.commerceId)
      .reduce((acc, event) => {
        acc[event.commerceId!] = (acc[event.commerceId!] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(commerceStats)
      .map(([commerceId, interactions]) => ({ commerceId, interactions }))
      .sort((a, b) => b.interactions - a.interactions);
  }

  getConversionRate(): number {
    const totalLeads = this.leads.length;
    const convertedLeads = this.leads.filter(l => l.converted).length;
    return totalLeads > 0 ? (convertedLeads / totalLeads) * 100 : 0;
  }
}

// Instância global
export const analytics = new Analytics();

// Funções de conveniência
export const trackCommerceCall = (commerceId: string, commerceName: string, source: string) => {
  analytics.trackCommerceInteraction(commerceId, commerceName, 'call', source);
};

export const trackCommerceWhatsApp = (commerceId: string, commerceName: string, source: string) => {
  analytics.trackCommerceInteraction(commerceId, commerceName, 'whatsapp', source);
};

export const trackCommerceEmail = (commerceId: string, commerceName: string, source: string) => {
  analytics.trackCommerceInteraction(commerceId, commerceName, 'email', source);
};

export const trackCommerceWebsite = (commerceId: string, commerceName: string, source: string) => {
  analytics.trackCommerceInteraction(commerceId, commerceName, 'website', source);
};

export const trackCommerceMaps = (commerceId: string, commerceName: string, source: string) => {
  analytics.trackCommerceInteraction(commerceId, commerceName, 'maps', source);
};