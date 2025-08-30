import React, { Component } from 'react';

class ClickCounter extends Component {
  constructor(props) {
    super(props);
    // Initialize the counter state to 0
    this.state = {
      count: 0
    };
  }

  // Method to handle the button click and increment the counter
  incrementCounter = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Click Counter</h1>
        <p className="text-xl mb-4">Counter: {this.state.count}</p>
        <button
          onClick={this.incrementCounter}
          className="px-4 py-2 bg-blue-500 text-black font-semibold rounded hover:bg-blue-700"
        >
          Increment
        </button>
      </div>
    );
  }
}

export default ClickCounter;
