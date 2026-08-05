
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./testpage.css";

// ======================================================
// QUIZ QUESTIONS
// ======================================================

const questionBank = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Markup Language",
            "Home Tool Markup Language",
        ],
        answer: 0,
    },
    {
        question: "Which language is used to style web pages?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python",
        ],
        answer: 1,
    },
    {
        question: "Which language is used to make web pages interactive?",
        options: [
            "CSS",
            "HTML",
            "JavaScript",
            "SQL",
        ],
        answer: 2,
    },
    {
        question: "Which library is used for building user interfaces?",
        options: [
            "MongoDB",
            "React",
            "Express",
            "Node.js",
        ],
        answer: 1,
    },
    {
        question: "Which command is used to create a new React application?",
        options: [
            "npm create vite@latest",
            "npm install react",
            "node create react",
            "react new app",
        ],
        answer: 0,
    },
    {
        question: "Which database is a relational database?",
        options: [
            "MongoDB",
            "PostgreSQL",
            "Redis",
            "Firebase",
        ],
        answer: 1,
    },
    {
        question: "What is the default port for PostgreSQL?",
        options: [
            "3000",
            "5000",
            "5432",
            "8080",
        ],
        answer: 2,
    },
    {
        question:
            "Which technology is commonly used to create backend APIs with JavaScript?",
        options: [
            "Express.js",
            "CSS",
            "HTML",
            "React",
        ],
        answer: 0,
    },
    {
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Programming Internet",
            "Application Process Integration",
            "Advanced Program Interface",
        ],
        answer: 0,
    },
    {
        question:
            "Which keyword is used to declare a constant in JavaScript?",
        options: [
            "var",
            "let",
            "const",
            "constant",
        ],
        answer: 2,
    },
];
const shuffleQuestions = (questions) => {
    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
};


// ======================================================
// QUIZ COMPONENT
// ======================================================

function Quiz() {

    const navigate = useNavigate();

    
    const [questions] = useState(() =>
        shuffleQuestions(questionBank)
    );

    // ==================================================
    // STATES
    // ==================================================

    const [currentQuestion, setCurrentQuestion] = useState(0);

    const [selectedAnswers, setSelectedAnswers] = useState(
        Array(questions.length).fill(null)
    );

    // 1 minute timer
    const [timeLeft, setTimeLeft] = useState(2 * 60);

    // Exit modal
    const [showExitModal, setShowExitModal] = useState(false);

    // Unanswered questions modal
    const [showUnansweredModal, setShowUnansweredModal] =
        useState(false);

    const [unansweredQuestions, setUnansweredQuestions] =
        useState([]);

    // Prevent duplicate submission
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Prevent timer from submitting more than once
    const hasAutoSubmitted = useRef(false);


    // ==================================================
    // TIMER
    // ==================================================

    useEffect(() => {

        // When timer reaches 00:00
        if (timeLeft <= 0) {

            // Make sure auto-submit happens only once
            if (!hasAutoSubmitted.current) {

                hasAutoSubmitted.current = true;

                submitQuiz(true);
            }

            return;
        }


        // Decrease timer every second
        const timer = setTimeout(() => {

            setTimeLeft((previousTime) => {

                if (previousTime <= 1) {
                    return 0;
                }

                return previousTime - 1;
            });

        }, 1000);


        // Cleanup timer
        return () => clearTimeout(timer);

    }, [timeLeft]);


    // ==================================================
    // FORMAT TIMER
    // ==================================================

    const formatTime = () => {

        const minutes = Math.floor(timeLeft / 60);

        const seconds = timeLeft % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            seconds
        ).padStart(2, "0")
            } `;
    };


    // ==================================================
    // SELECT ANSWER
    // ==================================================

    const handleAnswer = (index) => {

        const updatedAnswers = [...selectedAnswers];

        updatedAnswers[currentQuestion] = index;

        setSelectedAnswers(updatedAnswers);
    };


    // ==================================================
    // NEXT QUESTION
    // ==================================================

    const handleNext = () => {

        if (currentQuestion < questions.length - 1) {

            setCurrentQuestion(currentQuestion + 1);
        }
    };


    // ==================================================
    // PREVIOUS QUESTION
    // ==================================================

    const handlePrevious = () => {

        if (currentQuestion > 0) {

            setCurrentQuestion(currentQuestion - 1);
        }
    };


    // ==================================================
    // QUESTION NAVIGATION
    // ==================================================

    const goToQuestion = (index) => {

        setCurrentQuestion(index);
    };


    // ==================================================
    // SUBMIT QUIZ
    // ==================================================

    const submitQuiz = async (isAutoSubmit = false) => {

        // ==================================================
        // MANUAL SUBMISSION
        // SHOW CONFIRMATION MODAL
        // ==================================================

        if (!isAutoSubmit) {

            if (isSubmitting) {
                return;
            }

            // Find unanswered questions
            const unanswered = selectedAnswers
                .map((answer, index) => {
                    return answer === null ? index + 1 : null;
                })
                .filter(
                    (questionNumber) =>
                        questionNumber !== null
                );

            // Store unanswered questions
            setUnansweredQuestions(unanswered);

            // Show confirmation modal
            setShowUnansweredModal(true);

            return;
        }


        // ==================================================
        // PREVENT DUPLICATE SUBMISSION
        // ==================================================

        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);


        // ==================================================
        // CALCULATE SCORE
        // CORRECT = +1
        // WRONG = -1
        // UNANSWERED = 0
        // ==================================================

        let correctAnswers = 0;
        let wrongAnswers = 0;
        let unansweredAnswers = 0;

        questions.forEach((question, index) => {

            const selectedAnswer = selectedAnswers[index];

            // Unanswered = 0 marks
            if (selectedAnswer === null) {
                unansweredAnswers++;
            }

            // Correct = +1 mark
            else if (selectedAnswer === question.answer) {
                correctAnswers++;
            }

            // Wrong = -1 mark
            else {
                wrongAnswers++;
            }
        });


        // ==========================================
        // FINAL MARKS
        // ==========================================

        const score =
            correctAnswers - wrongAnswers;

        // ==================================================
        // CALCULATE PERCENTAGE
        // ==================================================

        const rawPercentage =
            (score / questions.length) * 100;

        const percentage =
            Math.max(0, rawPercentage).toFixed(2);


        // ==================================================
        // CREATE RESULT
        // ==================================================

        const result = {

            quizName: "Web Development",

            score: score,

            correctAnswers: correctAnswers,

            wrongAnswers: wrongAnswers,

            unansweredAnswers: unansweredAnswers,

            totalQuestions: questions.length,

            percentage: percentage,

            passingPercentage: 50,

            date: new Date().toLocaleDateString(),

            time: new Date().toLocaleTimeString(),
        };


        // ==================================================
        // SAVE LATEST RESULT
        // ==================================================

        localStorage.setItem(
            "quizResult",
            JSON.stringify(result)
        );


        // ==================================================
        // GET LOGGED-IN STUDENT
        // ==================================================

        const student = JSON.parse(
            localStorage.getItem("student")
        );


        // ==================================================
        // IF STUDENT NOT FOUND
        // ==================================================

        if (!student) {

            console.error(
                "Student is not logged in"
            );

            navigate("/result");

            return;
        }


        // ==================================================
        // SAVE RESULT TO BACKEND
        // ==================================================

        try {

            console.log(
                isAutoSubmit
                    ? "Time ended. Auto submitting quiz..."
                    : "Submitting quiz..."
            );


            const response = await fetch(
                "http://localhost:5000/api/results/save",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({

                        id: student.id,

                        email: student.email,

                        quiz_name:
                            "Web Development Assessment",

                        total_questions:
                            questions.length,

                        correct_answers:
                            correctAnswers,

                        wrong_answers:
                            wrongAnswers,

                        unanswered_answers:
                            unansweredAnswers,

                        marks:
                            score,

                        percentage:
                            percentage,
                    }),
                }
            );


            console.log(
                "Result API status:",
                response.status
            );


            // ==================================================
            // UPDATE STUDENT PERFORMANCE
            // ==================================================

            if (response.ok) {

                const performanceResponse =
                    await fetch(
                        `http://localhost:5000/api/students/performance/${student.id}`,
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json",
                            },

                            body: JSON.stringify({

                                score:
                                    score,

                                totalQuestions:
                                    questions.length,
                            }),
                        }
                    );


                console.log(
                    "Performance API status:",
                    performanceResponse.status
                );
            }


        } catch (error) {

            console.error(
                "Quiz submission error:",
                error
            );
        }


        // ==================================================
        // GO TO RESULT PAGE
        // ==================================================

        navigate("/result");
    };
    const confirmSubmitQuiz = () => {

        setShowUnansweredModal(false);

        submitQuiz(true);
    };

    // ==================================================
    // PROGRESS
    // ==================================================

    const progress =
        ((currentQuestion + 1) /
            questions.length) *
        100;


    // ==================================================
    // EXIT QUIZ
    // ==================================================

    const handleExitQuiz = () => {

        setShowExitModal(true);
    };


    // ==================================================
    // CONFIRM EXIT
    // ==================================================

    const confirmExit = () => {

        setShowExitModal(false);

        navigate("/home");
    };


    // ==================================================
    // CANCEL EXIT
    // ==================================================

    const cancelExit = () => {

        setShowExitModal(false);
    };


    // ==================================================
    // JSX
    // ==================================================

    return (

        <div className="quiz-page">

            {/* ==========================================
                HEADER
            ========================================== */}

            <header className="quiz-header">

                <div className="quiz-title">

                    <h1>
                        Web Development Quiz
                    </h1>

                    <p>
                        Test your web development knowledge
                    </p>

                </div>


                <div className="quiz-header-actions">

                    {/* Timer */}

                    <div className="timer">

                        <span>
                            ⏱
                        </span>

                        {formatTime()}

                    </div>


                    {/* Exit Button */}

                    <button
                        className="exit-quiz-button"
                        onClick={handleExitQuiz}
                    >
                        ✕ Exit Quiz
                    </button>

                </div>

            </header>


            {/* ==========================================
                PROGRESS
            ========================================== */}

            <div className="progress-container">

                <div className="progress-info">

                    <span>
                        Question {currentQuestion + 1} of{" "}
                        {questions.length}
                    </span>

                    <span>
                        {Math.round(progress)}% Complete
                    </span>

                </div>


                <div className="progress-bar">

                    <div
                        className="progress-fill"
                        style={{
                            width: `${progress}%`,
                        }}
                    />

                </div>

            </div>


            {/* ==========================================
                QUIZ CONTENT
            ========================================== */}

            <div className="quiz-content">


                {/* ======================================
                    QUESTION NAVIGATION
                ====================================== */}

                <aside className="question-navigation">

                    <h3>
                        Questions
                    </h3>


                    <div className="question-buttons">

                        {questions.map(
                            (_, index) => (

                                <button
                                    key={index}
                                    className={`
                                        qnavi
                                        ${currentQuestion ===
                                            index
                                            ? "active"
                                            : ""
                                        }
                                        ${selectedAnswers[
                                            index
                                        ] !== null
                                            ? "attempted"
                                            : ""
                                        }
                                    `}
                                    onClick={() =>
                                        goToQuestion(index)
                                    }
                                >

                                    {index + 1}

                                </button>
                            )
                        )}

                    </div>


                    {/* Legend */}

                    <div className="legend">

                        <div>

                            <span className="legend-box current" />

                            Current

                        </div>


                        <div>

                            <span className="legend-box attempted" />

                            Attempted

                        </div>


                        <div>

                            <span className="legend-box unanswered" />

                            Unanswered

                        </div>

                    </div>


                    {/* Quiz Tips */}

                    <div className="quiz-tips-card">

                        <div className="tips-icon">
                            💡
                        </div>

                        <h3>
                            Quiz Tips
                        </h3>

                        <ul>

                            <li>
                                Read each question carefully.
                            </li>

                            <li>
                                You can use Previous to review your answers.
                            </li>

                            <li>
                                Green numbers indicate attempted questions.
                            </li>

                            <li>
                                Unanswered questions receive 0 marks.
                            </li>

                            <li>
                                Wrong answers have a -1 mark penalty.
                            </li>

                        </ul>
                    </div>

                </aside>


                {/* ======================================
                    QUESTION AREA
                ====================================== */}

                <main className="question-container">


                    {/* Question Number */}

                    <div className="question-number">

                        Question {currentQuestion + 1}

                    </div>


                    {/* Question */}

                    <h2>

                        {
                            questions[
                                currentQuestion
                            ].question
                        }

                    </h2>


                    {/* Options */}

                    <div className="options">

                        {
                            questions[
                                currentQuestion
                            ].options.map(
                                (
                                    option,
                                    index
                                ) => (

                                    <label
                                        key={index}
                                        className={
                                            selectedAnswers[
                                                currentQuestion
                                            ] === index
                                                ? "option selected"
                                                : "option"
                                        }
                                    >

                                        <input
                                            type="radio"
                                            name={`question-${currentQuestion}`}
                                            checked={
                                                selectedAnswers[
                                                currentQuestion
                                                ] === index
                                            }
                                            onChange={() =>
                                                handleAnswer(
                                                    index
                                                )
                                            }
                                        />


                                        <span className="option-letter">

                                            {
                                                String.fromCharCode(
                                                    65 + index
                                                )
                                            }

                                        </span>


                                        <span>

                                            {option}

                                        </span>

                                    </label>
                                )
                            )
                        }

                    </div>


                    {/* ======================================
                        NAVIGATION BUTTONS
                    ====================================== */}

                    <div className="quiz-navigation">


                        {/* Previous Button */}

                        <button
                            className="previous-button"
                            onClick={handlePrevious}
                            disabled={
                                currentQuestion === 0
                            }
                        >

                            ← Previous

                        </button>


                        {/* Next / Submit Button */}

                        {
                            currentQuestion ===
                                questions.length - 1

                                ? (

                                    <button
                                        className="submit-button"
                                        onClick={() =>
                                            submitQuiz(false)
                                        }
                                        disabled={isSubmitting}
                                    >

                                        {
                                            isSubmitting
                                                ? "Submitting..."
                                                : "Submit Quiz"
                                        }

                                    </button>

                                )

                                : (

                                    <button
                                        className="next-button"
                                        onClick={handleNext}
                                    >

                                        Next →

                                    </button>

                                )
                        }

                    </div>

                </main>

            </div>


            {/* ==========================================
                EXIT QUIZ MODAL
            ========================================== */}

            {
                showExitModal && (

                    <div className="exit-modal-overlay">

                        <div className="exit-modal">

                            <div className="exit-modal-icon">
                                !
                            </div>


                            <h2>
                                Exit Quiz?
                            </h2>


                            <p>

                                Are you sure you want
                                to exit the quiz?

                                <br />

                                Your current progress
                                will be lost.

                            </p>


                            <div className="exit-modal-actions">

                                <button
                                    className="cancel-exit-button"
                                    onClick={cancelExit}
                                >

                                    Cancel

                                </button>


                                <button
                                    className="confirm-exit-button"
                                    onClick={confirmExit}
                                >

                                    Yes, Exit Quiz

                                </button>

                            </div>

                        </div>

                    </div>
                )
            }


            {/* ==========================================
                UNANSWERED QUESTIONS MODAL
            ========================================== */}

            {
                showUnansweredModal && (

                    <div className="unanswered-modal-overlay">

                        <div className="unanswered-modal">

                            {/* Icon */}

                            <div className="unanswered-modal-icon">
                                !
                            </div>


                            {/* Heading */}

                            <h2>
                                Submit Quiz?
                            </h2>


                            {/* Message */}

                            <p>

                                Are you sure you want to
                                submit your quiz?

                                <br />

                                Unanswered questions will
                                receive 0 marks.

                            </p>


                            {/* Unanswered Questions */}

                            {
                                unansweredQuestions.length > 0 && (

                                    <div className="unanswered-info">

                                        <span>
                                            Unanswered Questions
                                        </span>

                                        <strong>
                                            {unansweredQuestions.join(", ")}
                                        </strong>

                                    </div>

                                )
                            }


                            {/* Modal Buttons */}

                            <div className="unanswered-modal-actions">

                                {/* Cancel */}

                                <button
                                    className="cancel-submit-button"
                                    onClick={() =>
                                        setShowUnansweredModal(false)
                                    }
                                >
                                    Cancel
                                </button>


                                {/* Submit */}

                                <button
                                    className="confirm-submit-button"
                                    onClick={confirmSubmitQuiz}
                                >
                                    Submit Quiz
                                </button>

                            </div>

                        </div>

                    </div>
                )
            }
        </div>
    );
}


export default Quiz;

