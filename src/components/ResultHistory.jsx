import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./resultHistory.css";

function Result() {

    const navigate = useNavigate();

    const [latestResult, setLatestResult] =
        useState(null);

    const [quizHistory, setQuizHistory] =
        useState([]);


    // ==========================================
    // LOAD RESULTS
    // ==========================================

    const student = JSON.parse(localStorage.getItem("student"));

    useEffect(() => {

        if (!student) {
            setQuizHistory([]);
            return;
        }

        const fetchQuizHistory = async () => {


            try {

                const response = await fetch(
                    `http://localhost:5000/api/results/student/${student.id}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch quiz history");
                }

                const data = await response.json();

                setQuizHistory(data);
                if (data.length > 0) {
                    setLatestResult(data[0]);
                }

            } catch (error) {

                console.error(error);

                setQuizHistory([]);

            }

        };

        fetchQuizHistory();

    }, [student]);


    // ==========================================
    // CALCULATE STATISTICS
    // ==========================================

    const totalQuizzes =
        quizHistory.length;

    const totalCorrect =
        quizHistory.reduce(
            (total, quiz) =>
                total + Number(quiz.marks),
            0
        );

    const totalQuestions =
        quizHistory.reduce(
            (total, quiz) =>
                total + Number(quiz.total_questions),
            0
        );

    const averagePercentage =
        totalQuizzes > 0
            ? (
                quizHistory.reduce(
                    (total, quiz) =>
                        total +
                        Number(quiz.percentage),
                    0
                ) / totalQuizzes
            ).toFixed(2)
            : 0;


    const bestScore =
        totalQuizzes > 0
            ? Math.max(
                ...quizHistory.map(
                    quiz =>
                        Number(quiz.percentage)
                )
            )
            : 0;


    // ==========================================
    // GET PERFORMANCE MESSAGE
    // ==========================================

    const getPerformanceMessage = (
        percentage
    ) => {

        if (percentage >= 90) {
            return "Excellent Performance";
        }

        if (percentage >= 75) {
            return "Great Performance";
        }

        if (percentage >= 50) {
            return "Good Performance";
        }

        return "Keep Practicing";
    };


    // ==========================================
    // GET STATUS
    // ==========================================

    const getStatus = (
        percentage
    ) => {

        if (percentage >= 50) {
            return "Passed";
        }

        return "Needs Improvement";
    };


    // ==========================================
    // CLEAR HISTORY
    // ==========================================

    const clearHistory = () => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete all quiz history?"
            );

        if (!confirmDelete) {
            return;
        }

        localStorage.removeItem(
            "quizHistory"
        );

        localStorage.removeItem(
            "quizResult"
        );

        setQuizHistory([]);
        setLatestResult(null);

    };



    return (

        <div className="result-pagetwo">

            {/* ==================================
                HEADER
            ================================== */}

            <header className="result-headertwo">

                <div>

                    <h1>
                        Quiz Performance
                    </h1>

                    <p>
                        Track your learning journey
                        and quiz performance
                    </p>

                </div>


                <button
                    className="home-buttontwo"
                    onClick={() =>
                        navigate("/home")
                    }
                >
                    ← Back to Home
                </button>

            </header>


            {/* ==================================
                LATEST RESULT
            ================================== */}

            {latestResult && (

                <section className="latest-result-card">

                    <div className="result-card-left">

                        <span className="result-label">
                            Latest Quiz Result
                        </span>

                        <h2>
                            {latestResult.quiz_name}
                        </h2>

                        <p>
                            Completed on{" "}
                            {new Date(latestResult.created_at).toLocaleString()}
                            {" "}{" "}
                            {latestResult.time}
                        </p>

                    </div>


                    <div className="score-circle">

                        <strong>
                            {latestResult.percentage}%
                        </strong>

                        <span>
                            Score
                        </span>

                    </div>


                    <div className="latest-score-info">

                        <div>

                            <strong>
                                {latestResult.marks}
                            </strong>

                            <span>
                                Correct Answers
                            </span>

                        </div>

                        <div>

                            <strong>
                                {latestResult.total_questions}
                            </strong>

                            <span>
                                Total Questions
                            </span>

                        </div>
                    </div>

                </section>

            )}


            {/* ==================================
                STATISTICS
            ================================== */}

            <section className="statistics-grid">


                <div className="stat-card">

                    <div className="stat-icon">
                        📚
                    </div>

                    <div>

                        <span>
                            Total Quizzes
                        </span>

                        <strong>
                            {totalQuizzes}
                        </strong>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        🎯
                    </div>

                    <div>

                        <span>
                            Average Score
                        </span>

                        <strong>
                            {averagePercentage}%
                        </strong>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        🏆
                    </div>

                    <div>

                        <span>
                            Best Score
                        </span>

                        <strong>
                            {bestScore}%
                        </strong>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        ✅
                    </div>

                    <div>

                        <span>
                            Correct Answers
                        </span>

                        <strong>
                            {totalCorrect}
                        </strong>

                    </div>

                </div>

            </section>


            {/* ==================================
                PERFORMANCE OVERVIEW
            ================================== */}

            {latestResult && (

                <section className="performance-card">

                    <div className="performance-header">

                        <div>

                            <h2>
                                Performance Overview
                            </h2>

                            <p>
                                Your latest quiz performance
                            </p>

                        </div>

                        <span
                            className={
                                Number(
                                    latestResult.percentage
                                ) >= 50
                                    ? "status passed"
                                    : "status failed"
                            }
                        >
                            {getStatus(
                                latestResult.percentage
                            )}
                        </span>

                    </div>


                    <div className="performance-content">

                        <div className="performance-progress">

                            <div className="progress-label">

                                <span>
                                    Score Progress
                                </span>

                                <strong>
                                    {latestResult.percentage}%
                                </strong>

                            </div>


                            <div className="progress-bar">

                                <div
                                    className="progress-fill"
                                    style={{
                                        width:
                                            `${latestResult.percentage}%`
                                    }}
                                />

                            </div>

                        </div>


                        <div className="performance-message">

                            <h3>
                                {getPerformanceMessage(
                                    Number(
                                        latestResult.percentage
                                    )
                                )}
                            </h3>

                            <p>
                                Keep practicing and
                                continue improving your
                                web development skills.
                            </p>

                        </div>

                    </div>

                </section>

            )}


            {/* ==================================
                QUIZ HISTORY
            ================================== */}

            <section className="history-section">

                <div className="quiz-history-list">

                    {quizHistory
                        .slice()
                        .reverse()
                        .map((quiz) => {

                            const percentage = Number(quiz.percentage);

                            const passingPercentage = 50;

                            const isPassed = percentage >= passingPercentage;

                            return (

                                <div
                                    className="quiz-history-card"
                                    key={quiz.id}
                                >

                                    {/* Quiz Icon */}
                                    <div className="quiz-history-icon">
                                        📝
                                    </div>


                                    {/* Quiz Details */}
                                    <div className="quiz-history-info">

                                        <h3>
                                            {quiz.quiz_name}
                                        </h3>

                                        <p>
                                            Completed on{" "}
                                            {new Date(
                                                quiz.created_at
                                            ).toLocaleString()}
                                        </p>

                                    </div>


                                    {/* Percentage */}
                                    <div className="quiz-percentage">

                                        <span>
                                            Percentage
                                        </span>

                                        <strong>
                                            {quiz.percentage}%
                                        </strong>

                                    </div>


                                    {/* Passing Percentage */}
                                    <div className="quiz-passing">

                                        <span>
                                            Passing Percentage
                                        </span>

                                        <strong>
                                            50%
                                        </strong>

                                    </div>


                                    {/* Status */}
                                    <div>

                                        <span
                                            className={
                                                isPassed
                                                    ? "status passed"
                                                    : "status failed"
                                            }
                                        >
                                            {isPassed
                                                ? "Passed"
                                                : "Failed"}
                                        </span>

                                    </div>

                                </div>

                            );

                        })}

                </div>

            </section>

        </div>
    );
}


export default Result;