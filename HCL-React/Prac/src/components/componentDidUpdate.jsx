import { Component } from 'react'

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        };
    }
    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 });
    }
    componentDidUpdate(prevProps, prevState) {
        const outputDiv = document.getElementById('output');
        if (outputDiv) {
            const p = document.createElement('p');
            p.textContent = `Previous Count: ${prevState.count}, Current Count: ${this.state.count}`;
            outputDiv.appendChild(p);
        }
    }

    render() {
        return (
            <div>
                <h1>Counter</h1>
                <p>Count: {this.state.count}</p>
                <button onClick={this.handleIncrement}>Increment</button>
                <div id='output'></div>
            </div>
        );
    }
}

export default Counter;