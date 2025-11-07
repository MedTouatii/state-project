
import React, { Component } from 'react';
import './App.css';
import personProfile from './components/Person';

// Class-based App component handles visibility toggling and renders the profile card
class App extends Component {
  state = {
    // Persist the shared person data in state so UI always reflects the latest import
    person: personProfile,
    // Flag controls whether the profile card is visible on screen
    shows: false,
    // Counter tracks how long the profile has been visible in seconds
    elapsedSeconds: 0
  };

  // Flip the `shows` flag to show or hide the person card
  toggleProfile = () => {
    this.setState(
      (prevState) => {
        const nextShows = !prevState.shows;
        return {
          shows: nextShows,
          elapsedSeconds: nextShows ? 0 : prevState.elapsedSeconds
        };
      },
      () => {
        if (this.state.shows) {
          this.startTimer();
        } else {
          this.stopTimer();
        }
      }
    );
  };

  // Begin a second-based interval every time the profile becomes visible
  startTimer = () => {
    this.stopTimer();
    this.timerId = setInterval(() => {
      this.setState((prevState) => ({ elapsedSeconds: prevState.elapsedSeconds + 1 }));
    }, 1000);
  };

  // Ensure the active interval is cleared whenever we hide or unmount
  stopTimer = () => {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  };

  // Clear the timer to avoid memory leaks when the component unmounts
  componentWillUnmount() {
    this.stopTimer();
  }

  render() {
    const { person, shows, elapsedSeconds } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          {/* Primary action button for revealing or concealing the profile details */}
          <button onClick={this.toggleProfile}>{shows ? 'Hide Profile' : 'Show Profile'}</button>
          {shows && (
            <div className="profile-card">
              <span className="profile-timer">Visible for {elapsedSeconds}s</span>
              <div className="profile-visual">
                {/* Hero image for the professional profile */}
                <img src={person.imgSrc} alt={person.fullName} className="profile-image" />
              </div>
              <div className="profile-content">
                {/* Key identity and role information */}
                <h2>{person.fullName}</h2>
                <p className="profile-role">{person.profession}</p>
                <p className="profile-location">{person.location}</p>
                {/* Short bio describing professional background */}
                <p className="profile-bio">{person.bio}</p>
                {/* Highlight the person's most relevant skills */}
                <div className="profile-tags">
                  {person.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                {/* Provide a direct call-to-action for getting in touch */}
                <a className="profile-contact" href={`mailto:${person.contact}`}>
                  Contact Me
                </a>
              </div>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
