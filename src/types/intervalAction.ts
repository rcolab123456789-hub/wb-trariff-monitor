class IntervalAction {
    timeout: number;
    
    constructor(timeout: number) {
        this.timeout = timeout;
        this.action = this.action.bind(this);
    }

    protected action() { }

    public run() {
        setInterval(this.action, this.timeout);
    }
}

export default IntervalAction;