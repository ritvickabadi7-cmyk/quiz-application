import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResultPage.css";

function ResultPage() {
    const navigate = useNavigate();

    const [result, setResult] = useState(null);
    const [student, setStudent] = useState(null);


    useEffect(() => {
        const savedResult = localStorage.getItem("quizResult");
        const savedStudent = localStorage.getItem("student");

        if (savedResult && savedStudent) {
            const result = JSON.parse(savedResult);
            const student = JSON.parse(savedStudent);

            setResult(result);
            setStudent(student);

            // ✅ Call the function here

        }
    }, []);

    // Loading state
    if (!result) {
        return (
            <div className="result-loading">
                <h2>No quiz result found</h2>

                <p>
                    Please complete a quiz to view your result.
                </p>

                <button
                    onClick={() => navigate("/home")}
                >
                    Go to Home
                </button>
            </div>
        );
    }

    const score = Number(result.score) || 0;

    const totalQuestions =
        Number(result.totalQuestions) || 0;


    // ==========================================
    // CORRECT ANSWERS
    // ==========================================

    const correctAnswers =
        Number(result.correctAnswers) || 0;


    // ==========================================
    // WRONG ANSWERS
    // ==========================================

    const wrongAnswers =
        Number(result.wrongAnswers) || 0;


    // ==========================================
    // UNANSWERED QUESTIONS
    // ==========================================

    const unanswered =
        Number(result.unansweredAnswers) || 0;


    // ==========================================
    // PERCENTAGE
    // ==========================================

    const percentage =
        Number(result.percentage) || 0;

    // Performance message
    let performanceTitle = "";
    let performanceMessage = "";

    if (percentage >= 90) {
        performanceTitle = "Outstanding Performance!";
        performanceMessage =
            "Excellent work! You have demonstrated an exceptional understanding of the subject.";
    } else if (percentage >= 75) {
        performanceTitle = "Great Job!";
        performanceMessage =
            "You performed very well. Keep practicing to achieve an even higher score.";
    } else if (percentage >= 50) {
        performanceTitle = "Good Effort!";
        performanceMessage =
            "You have a good foundation. Review the topics you missed and try again.";
    } else {
        performanceTitle = "Keep Practicing!";
        performanceMessage =
            "Don't give up. Review the learning material and attempt the quiz again.";
    }

    return (
        <div className="result-page">

            {/* Header */}
            <header className="result-header">

                <div className="result-header-content">

                    <div>
                        <h1>Quiz Result</h1>

                        <p>
                            Web Development Assessment
                        </p>
                    </div>

                    <button
                        className="home-button"
                        onClick={() =>
                            navigate("/home")
                        }
                    >
                        ← Back to Home
                    </button>

                </div>

            </header>


            {/* Main Content */}
            <main className="result-container">

                {/* Student Information */}
                <section className="student-card">

                    <div className="student-avatar">
                        {student?.fname
                            ? student.fname
                                .charAt(0)
                                .toUpperCase()
                            : "S"}
                    </div>

                    <div className="student-info">

                        <h2>
                            {student
                                ? `${student.fname} ${student.lname}`
                                : "Student"}
                        </h2>

                        <p>
                            {student?.email ||
                                "Quiz Participant"}
                        </p>

                    </div>

                    <div className="result-status">

                        {percentage >= 50
                            ? "PASSED"
                            : "NEEDS IMPROVEMENT"}

                    </div>

                </section>


                {/* Main Score Card */}
                <section className="score-card">

                    <div className="score-circle">

                        <div className="score-circle-inner">

                            <strong>
                                {percentage}%
                            </strong>

                            <span>
                                Overall Score
                            </span>

                        </div>

                    </div>


                    <div className="score-content">

                        <span className="result-label">
                            Your Final Score
                        </span>

                        <h2>
                            {score}
                            <span>
                                / {totalQuestions}
                            </span>
                        </h2>

                        <h3>
                            {performanceTitle}
                        </h3>

                        <p>
                            {performanceMessage}
                        </p>

                    </div>

                </section>


                {/* Statistics */}
                <section className="statistics">

                    <div className="stat-card">

                        <div className="stat-icon correct-icon">
                            ✓
                        </div>

                        <div>
                            <span>
                                Correct Answers
                            </span>

                            <strong>
                                {correctAnswers}
                            </strong>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon wrong-icon">
                            ✕
                        </div>

                        <div>
                            <span>
                                Wrong Answers
                            </span>

                            <strong>
                                {wrongAnswers}
                            </strong>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon unanswered-icon">
                            —
                        </div>

                        <div>
                            <span>
                                Unanswered
                            </span>

                            <strong>
                                {unanswered}
                            </strong>
                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon total-icon">
                            #
                        </div>

                        <div>
                            <span>
                                Total Questions
                            </span>

                            <strong>
                                {totalQuestions}
                            </strong>
                        </div>

                    </div>

                </section>


                {/* Performance Section */}
                <section className="performance-card">

                    <div className="section-heading">

                        <div>
                            <h2>
                                Performance Overview
                            </h2>

                            <p>
                                Your quiz performance summary
                            </p>
                        </div>

                        <strong>
                            {percentage}%
                        </strong>

                    </div>


                    <div className="performance-bar">

                        <div
                            className="performance-fill"
                            style={{
                                width:
                                    `${percentage}%`
                            }}
                        ></div>

                    </div>


                    <div className="performance-labels">

                        <span>
                            0%
                        </span>

                        <span>
                            Your Score: {percentage}%
                        </span>

                        <span>
                            100%
                        </span>

                    </div>

                </section>


                {/* Result Summary */}
                <section className="summary-card">

                    <h2>
                        Result Summary
                    </h2>

                    <div className="summary-grid">

                        <div>
                            <span>
                                Quiz Name
                            </span>

                            <strong>
                                Web Development Assessment
                            </strong>
                        </div>

                        <div>
                            <span>
                                Questions Attempted
                            </span>

                            <strong>
                                {totalQuestions -
                                    unanswered}
                                / {totalQuestions}
                            </strong>
                        </div>

                        <div>
                            <span>
                                Accuracy
                            </span>

                            <strong>
                                {percentage}%
                            </strong>
                        </div>

                        <div>
                            <span>
                                Result
                            </span>

                            <strong
                                className={
                                    percentage >= 50
                                        ? "passed"
                                        : "failed"
                                }
                            >
                                {percentage >= 50
                                    ? "Passed"
                                    : "Failed"}
                            </strong>
                        </div>

                    </div>

                </section>


                {/* Action Buttons */}
                <section className="result-actions">

                    <button
                        className="retake-button"
                        onClick={() => {

                            localStorage.removeItem(
                                "quizResult"
                            );

                            navigate("/testpage");

                        }}
                    >
                        ↻ Retake Quiz
                    </button>


                    <button
                        className="dashboard-button"
                        onClick={() =>
                            navigate("/results-history")

                        }

                    >
                        Go to Dashboard
                    </button>

                </section>


                {/* Footer Message */}
                <div className="result-footer">

                    <h3>
                        Keep Learning, Keep Growing!
                    </h3>

                    <p>
                        Every quiz is an opportunity
                        to improve your knowledge.
                        Continue practicing and aim
                        for your best score.
                    </p>

                </div>

            </main>

        </div>
    );
}

export default ResultPage;