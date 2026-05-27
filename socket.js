const EventEmitter = require('events');

class SSESocket extends EventEmitter {
  constructor(res) {
    super();
    this.res = res;
    this.reconnectTimer = null;
    this.retryCount = 0;
    this.maxRetries = 5;
    this._setupHeaders();
  }

  _setupHeaders() {
    this.res.setHeader('Content-Type', 'text/event-stream');
    this.res.setHeader('Cache-Control', 'no-cache');
    this.res.setHeader('Connection', 'keep-alive');
  }

  send(event, data) {
    this.res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  }

  scheduleReconnect(delay = 3000) {
    // BUG: reconnectTimer not cleared on successful recovery
    // causing duplicate listeners on reconnect
    this.reconnectTimer = setTimeout(() => {
      this.retryCount++;
      this.emit('reconnect', this.retryCount);
      this.connect();
    }, delay);
  }

  connect() {
    this.emit('connecting');
    // TODO: clear reconnectTimer here after successful connection
  }

  disconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.res.end();
    this.emit('disconnected');
  }
}

module.exports = SSESocket;

// TODO: investigate duplicate reconnect events firing

// TESTED: reconnect fires twice on recovery - timer issue confirmed
