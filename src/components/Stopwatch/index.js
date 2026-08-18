// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    seconds: 0,
    timerId: null,
  }

  formatTime = secs => {
    const minutes = Math.floor(secs / 60)
    const secons = secs % 60
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes
    const formattedsecons = secons < 10 ? `0${secons}` : secons
    return `${formattedMinutes}:${formattedsecons}`
  }

  timer = () => {
    this.setState(prevState => ({
      seconds: prevState.seconds + 1,
    }))
  }

  startButtonCliked = () => {
    const id = setInterval(this.timer, 1000)
    this.setState({timerId: id})
  }

  stopButtonCliked = () => {
    const {timerId} = this.state
    clearInterval(timerId)
  }

  resetButtonCliked = () => {
    const {timerId} = this.state
    clearInterval(timerId)
    this.setState({seconds: 0})
  }

  render() {
    const {seconds} = this.state
    return (
      <div className="container">
        <h1 className="heading">Stopwatch</h1>
        <div className="inner-container">
          <div className="icon-holder">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="icon"
            />
            <h1 className="icon-heading">Timer</h1>
          </div>
          <h1 className="time">{this.formatTime(seconds)}</h1>
          <div className="btn-holders">
            <button
              type="button"
              className="start btn"
              onClick={this.startButtonCliked}
            >
              Start
            </button>
            <button
              type="button"
              className="stop btn"
              onClick={this.stopButtonCliked}
            >
              Stop
            </button>
            <button
              type="button"
              className="reset btn"
              onClick={this.resetButtonCliked}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
