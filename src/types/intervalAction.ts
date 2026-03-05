/** Базовый класс для действий, которые повторяются через заданный интервал */
class IntervalAction {
    timeout: number;
    
    constructor(timeout: number) {
        this.timeout = timeout;
        this.action = this.action.bind(this);
    }

    protected action() { }

    public run() {
        this.action();
        setInterval(this.action, this.timeout);
    }
}

export default IntervalAction;