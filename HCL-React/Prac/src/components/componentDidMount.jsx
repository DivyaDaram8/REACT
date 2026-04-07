import React from "react";

class MyComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: null,
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ data: "Data fetched!" });
    }, 1000);
  }

  render() {
    return (
      <div>
        <p>{this.state.data}</p>
      </div>
    );
  }
}

export default MyComponent;