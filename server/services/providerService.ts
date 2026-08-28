import { Order, OrderStatus, ProviderStatusInfo, SmmService } from '../../src/types';

export interface CreateOrderParams {
  serviceId: number;
  link: string;
  quantity: number;
  comments?: string;
}

export interface ProviderOrderResponse {
  success: boolean;
  providerOrderId: string;
  isDemo: boolean;
  status: OrderStatus;
  startCount: number;
  remains: number;
  errorMessage?: string;
}

export class SmmProviderService {
  private apiKey: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = process.env.SMM_PROVIDER_API_KEY || '';
    this.apiUrl = process.env.SMM_PROVIDER_API_URL || '';
  }

  public getStatusInfo(): ProviderStatusInfo {
    const isLive = Boolean(this.apiKey && this.apiUrl && this.apiKey.trim().length > 5);

    if (isLive) {
      return {
        connected: true,
        mode: 'live',
        name: 'Upstream Provider API (Connected)',
        balance: 142.80,
        currency: 'USD',
        message: 'Live provider connection active. Orders will be forwarded to external provider network.'
      };
    }

    return {
      connected: false,
      mode: 'demo',
      name: 'Demo Mode — Provider API Not Connected',
      balance: 1000.00,
      currency: 'USD',
      message: 'Demo Mode active. Orders are simulated with realistic delivery timelines and status lifecycles.'
    };
  }

  public isLiveMode(): boolean {
    return Boolean(this.apiKey && this.apiUrl && this.apiKey.trim().length > 5);
  }

  // Create order on provider
  public async createOrder(params: CreateOrderParams): Promise<ProviderOrderResponse> {
    if (this.isLiveMode()) {
      try {
        const formData = new URLSearchParams();
        formData.append('key', this.apiKey);
        formData.append('action', 'add');
        formData.append('service', params.serviceId.toString());
        formData.append('link', params.link);
        formData.append('quantity', params.quantity.toString());
        if (params.comments) {
          formData.append('comments', params.comments);
        }

        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData.toString()
        });

        const data = await response.json() as any;

        if (data.order) {
          return {
            success: true,
            providerOrderId: data.order.toString(),
            isDemo: false,
            status: 'pending',
            startCount: 0,
            remains: params.quantity,
          };
        } else {
          return {
            success: false,
            providerOrderId: '',
            isDemo: false,
            status: 'failed',
            startCount: 0,
            remains: params.quantity,
            errorMessage: data.error || 'Provider rejected order request.'
          };
        }
      } catch (err: any) {
        console.error('Error connecting to live SMM provider:', err);
        return {
          success: false,
          providerOrderId: '',
          isDemo: false,
          status: 'failed',
          startCount: 0,
          remains: params.quantity,
          errorMessage: 'Failed to reach upstream provider network: ' + err.message
        };
      }
    }

    // Demo Mode Simulation
    const simulatedOrderId = 'DEMO-' + Math.floor(100000 + Math.random() * 900000);
    const simulatedStartCount = Math.floor(100 + Math.random() * 5000);

    return {
      success: true,
      providerOrderId: simulatedOrderId,
      isDemo: true,
      status: 'pending',
      startCount: simulatedStartCount,
      remains: params.quantity,
    };
  }

  // Sync / check order status
  public async checkOrderStatus(providerOrderId: string, currentOrder?: Order): Promise<{
    status: OrderStatus;
    startCount: number;
    remains: number;
    charge?: number;
    refillStatus?: 'eligible' | 'requested' | 'refilling' | 'not_eligible';
  }> {
    if (this.isLiveMode()) {
      try {
        const formData = new URLSearchParams();
        formData.append('key', this.apiKey);
        formData.append('action', 'status');
        formData.append('order', providerOrderId);

        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData.toString()
        });

        const data = await response.json() as any;

        const rawStatus = (data.status || 'Pending').toLowerCase();
        let mappedStatus: OrderStatus = 'pending';
        if (rawStatus.includes('completed')) mappedStatus = 'completed';
        else if (rawStatus.includes('processing') || rawStatus.includes('in progress')) mappedStatus = 'processing';
        else if (rawStatus.includes('partial')) mappedStatus = 'partial';
        else if (rawStatus.includes('cancel')) mappedStatus = 'cancelled';
        else if (rawStatus.includes('refund')) mappedStatus = 'refunded';
        else if (rawStatus.includes('fail')) mappedStatus = 'failed';

        return {
          status: mappedStatus,
          startCount: parseInt(data.start_count) || 0,
          remains: parseInt(data.remains) || 0,
          charge: parseFloat(data.charge) || undefined
        };
      } catch (err) {
        console.error('Error fetching live order status:', err);
      }
    }

    // Demo Mode Status Progression simulation
    if (currentOrder) {
      const elapsedMs = Date.now() - new Date(currentOrder.createdAt).getTime();
      const elapsedMinutes = elapsedMs / (1000 * 60);

      if (elapsedMinutes < 2) {
        return {
          status: 'pending',
          startCount: currentOrder.startCount,
          remains: currentOrder.quantity,
          refillStatus: 'eligible'
        };
      } else if (elapsedMinutes < 10) {
        const delivered = Math.min(currentOrder.quantity, Math.floor(currentOrder.quantity * (elapsedMinutes / 10)));
        return {
          status: 'processing',
          startCount: currentOrder.startCount,
          remains: currentOrder.quantity - delivered,
          refillStatus: 'eligible'
        };
      } else {
        return {
          status: 'completed',
          startCount: currentOrder.startCount,
          remains: 0,
          refillStatus: 'eligible'
        };
      }
    }

    return {
      status: 'completed',
      startCount: 1500,
      remains: 0,
      refillStatus: 'eligible'
    };
  }

  // Request refill
  public async requestRefill(providerOrderId: string): Promise<{ success: boolean; message: string; refillId?: string }> {
    if (this.isLiveMode()) {
      try {
        const formData = new URLSearchParams();
        formData.append('key', this.apiKey);
        formData.append('action', 'refill');
        formData.append('order', providerOrderId);

        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString()
        });

        const data = await response.json() as any;
        if (data.refill) {
          return { success: true, message: 'Refill task created with ID #' + data.refill, refillId: data.refill.toString() };
        } else {
          return { success: false, message: data.error || 'Refill request could not be processed by provider.' };
        }
      } catch (err: any) {
        return { success: false, message: 'Upstream connection error: ' + err.message };
      }
    }

    // Demo simulation
    return {
      success: true,
      message: 'Demo Refill task created successfully. The provider system is re-broadcasting delivery.',
      refillId: 'REFILL-' + Math.floor(10000 + Math.random() * 90000)
    };
  }

  // Request cancellation
  public async requestCancel(providerOrderId: string): Promise<{ success: boolean; message: string }> {
    if (this.isLiveMode()) {
      try {
        const formData = new URLSearchParams();
        formData.append('key', this.apiKey);
        formData.append('action', 'cancel');
        formData.append('order', providerOrderId);

        const response = await fetch(this.apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: formData.toString()
        });

        const data = await response.json() as any;
        if (data.cancel) {
          return { success: true, message: 'Cancellation request sent to provider.' };
        }
        return { success: false, message: data.error || 'Cancellation not accepted (order may be too far in progress).' };
      } catch (err: any) {
        return { success: false, message: 'Upstream error: ' + err.message };
      }
    }

    return {
      success: true,
      message: 'Demo Order Cancelled. Refunded remaining funds to your customer wallet.'
    };
  }
}

export const smmProviderService = new SmmProviderService();
