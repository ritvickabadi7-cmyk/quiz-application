import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Assignment,
  EmojiEvents,
  KeyboardArrowDown,
  MenuBook,
  FormatListNumbered,
  AccessTime,
  CheckCircle,
  SkipNext,
  Warning,
  Send,
  Lightbulb,
  PlayArrow,
  Security,
} from "@mui/icons-material";

import "./instruction.css";

const InstructionPage = () => {
  const navigate = useNavigate();
  return (
    <div className="instruction-page">

      {/* Navbar */}
      {/* <nav className="navbar">

        <div className="logo">
          <div className="logo-icon">
            <MenuBook />
          </div>
          <span>Quiz<span>Master</span></span>
        </div>

        <div className="nav-links">
          <a href="/">
            <Home />
            Home
          </a>

          <a href="/quizzes">
            <Assignment />
            Quizzes
          </a>

          <a href="/leaderboard">
            <EmojiEvents />
            Leaderboard
          </a>
        </div>

        <div className="profile">
          <div className="profile-circle">R</div>
          <span>Ritvic Kabadi</span>
          <KeyboardArrowDown />
        </div>

      </nav> */}


      {/* Page Header */}
      <section className="page-header">

        <div className="header-content">

          <div className="header-icon">
            <Assignment />
          </div>

          <div>
            <h1>Quiz Instructions</h1>
            <p>
              Please read the instructions carefully before starting the quiz.
            </p>
          </div>

        </div>

        <div className="header-illustration">
          <div className="clipboard">
            <Assignment />
          </div>

          <div className="books">
            📚
          </div>

          <div className="clock">
            <AccessTime />
          </div>

          <div className="pencil">
            ✏️
          </div>
        </div>

      </section>


      {/* Main Instruction Card */}
      <section className="instruction-card">

        <h2>
          <MenuBook />
          General Instructions
        </h2>

        <div className="instruction-content">

          {/* Left Side */}
          <div className="instruction-list">

            <div className="instruction-item">
              <div className="item-icon">
                <FormatListNumbered />
              </div>

              <div>
                <h3>Total Questions</h3>
                <p>
                  This quiz contains <strong>10 multiple-choice questions.</strong>
                </p>
              </div>
            </div>


            <div className="instruction-item">
              <div className="item-icon">
                <AccessTime />
              </div>

              <div>
                <h3>Time Limit</h3>
                <p>
                  You have <strong>2 minutes</strong> to complete the quiz.
                  <br />
                  The timer will start automatically.
                </p>
              </div>
            </div>


            <div className="instruction-item">
              <div className="item-icon">
                <CheckCircle />
              </div>

              <div>
                <h3>Scoring</h3>
                <p>
                  Each correct answer carries 1 mark.
                  <br />
                  Each wrong answer carries -1 mark.
                  <br />
                  Each  unanswered question carries 0 mark.
                  <br />

                </p>
              </div>
            </div>


            <div className="instruction-item">
              <div className="item-icon">
                <SkipNext />
              </div>

              <div>
                <h3>Navigation</h3>
                <p>
                  Use the <strong>Next</strong> button to go to the next question.
                  <br />
                  Use the <strong>Previous</strong> button to go back.
                </p>
              </div>
            </div>


            <div className="instruction-item">
              <div className="item-icon">
                <Warning />
              </div>

              <div>
                <h3>Rules</h3>
                <p>
                  You cannot pause but you can exit the quiz while attempting.
                  <br />
                  Make sure to review your answers before submitting.
                </p>
              </div>
            </div>


            <div className="instruction-item">
              <div className="item-icon">
                <Send />
              </div>

              <div>
                <h3>Submit</h3>
                <p>
                  Click on the Submit button on the last question page
                  <br />
                  to submit your quiz.
                </p>
              </div>
            </div>

          </div>


          {/* Right Side */}
          <div className="tips-section">

            <h2>
              <Lightbulb />
              Quick Tips
            </h2>

            <ul>
              <li>
                <CheckCircle />
                Read each question carefully.
              </li>

              <li>
                <CheckCircle />
                Manage your time wisely.
              </li>

              <li>
                <CheckCircle />
                Attempt only confirm questions.
              </li>

              <li>
                <CheckCircle />
                Review your answers before submitting.
              </li>

              <li>
                <CheckCircle />
                Ensure a stable internet connection.
              </li>
            </ul>


            {/* Academic Integrity */}
            <div className="integrity-box">

              <h3>
                <Security />
                Academic Integrity
              </h3>

              <p>
                This quiz is designed to assess your knowledge.
                Please do not use any external help or resources.
              </p>

            </div>

          </div>

        </div>


        {/* Bottom Information */}
        <div className="bottom-section">

          <div className="info-box">
            <div className="info-icon">
              <AccessTime />
            </div>

            <div>
              <span>Time Limit</span>
              <strong>2:00 Minutes</strong>
            </div>
          </div>


          <div className="info-box">
            <div className="info-icon question-icon">
              ?
            </div>

            <div>
              <span>Total Questions</span>
              <strong>10 Questions</strong>
            </div>
          </div>


          <button
            className="start-quiz-btn"
            onClick={() => {
              navigate("/testpage");
            }}
          >
            <PlayArrow />
            Start Quiz
          </button>

        </div>

        <p className="best-wishes">
          All the best! 🚀
        </p>

      </section>

    </div>
  );
};

export default InstructionPage;