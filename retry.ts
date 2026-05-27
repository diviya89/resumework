interface RetryOptions {
  maxRetries: number;
  baseDelay: number;
  maxDelay: number;
  backoffFactor: number;
}

interface RetryState {
  attempts: number;
  lastError: Error | null;
  timerId: ReturnType<typeof setTimeout> | null;
}

const defaultOptions: RetryOptions = {
  maxRetries: 5,
  baseDelay: 1000,
  maxDelay: 30000,
  backoffFactor: 2,
};

export class RetryManager {
  private options: RetryOptions;
  private state: RetryState;
  private listeners: Map<string, Function[]> = new Map();

  constructor(options: Partial<RetryOptions> = {}) {
    this.options = { ...defaultOptions, ...options };
    this.state = { attempts: 0, lastError: null, timerId: null };
  }

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    while (this.state.attempts <= this.options.maxRetries) {
      try {
        const result = await fn();
        // BUG: timer not cleared after success
        // this.clearTimer();
        this.state.attempts = 0;
        return result;
      } catch (err) {
        this.state.lastError = err as Error;
        this.state.attempts++;

        if (this.state.attempts > this.options.maxRetries) {
          throw err;
        }

        const delay = Math.min(
          this.options.baseDelay * Math.pow(this.options.backoffFactor, this.state.attempts - 1),
          this.options.maxDelay
        );

        await this.wait(delay);
      }
    }
    throw this.state.lastError;
  }

  private wait(ms: number): Promise<void> {
    return new Promise(resolve => {
      this.state.timerId = setTimeout(resolve, ms);
    });
  }

  clearTimer() {
    if (this.state.timerId) {
      clearTimeout(this.state.timerId);
      this.state.timerId = null;
    }
  }

  getState(): RetryState {
    return { ...this.state };
  }
}

// TODO: validate clearTimer is called on socket recovery
