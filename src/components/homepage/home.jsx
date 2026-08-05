
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import "./home.css";

import Navbar from "../navbar";
import heroImage from "../../assets/heroimage.png";
import ImportContactsIcon from '@mui/icons-material/ImportContacts';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Button from "@mui/material/Button";
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import Webimg from "../../assets/wbdevimg.png";
import Pyimg from "../../assets/pyimg.png";
import Javaimg from "../../assets/jsimg.png";
import DBimg from "../../assets/dbimg.png";
import ListAltIcon from '@mui/icons-material/ListAlt';
import CrisisAlertIcon from '@mui/icons-material/CrisisAlert';
import MilitaryTechIcon from '@mui/icons-material/MilitaryTech';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SmsFailedIcon from '@mui/icons-material/SmsFailed';
import Typography from "@mui/material/Typography";
const Homepage = () => {
    const navigate = useNavigate();
    const [performance, setPerformance] = useState({
        quizzes_taken: 0,
        quizzes_passed: 0,
        quizzes_failed: 0,
        average_score: 0,
    });
    const [student, setStudent] = useState(
        JSON.parse(localStorage.getItem("student"))
    );
    useEffect(() => {

        const updateStudent = () => {
            setStudent(
                JSON.parse(localStorage.getItem("student"))
            );
        };

        window.addEventListener(
            "studentChanged",
            updateStudent
        );

        return () => {
            window.removeEventListener(
                "studentChanged",
                updateStudent
            );
        };

    }, []);
    useEffect(() => {

        const student = JSON.parse(localStorage.getItem("student"));

        if (!student) return;

        axios
            .get(`http://localhost:5000/api/students/performance/${student.id}`)
            .then((res) => {
                setPerformance(res.data);
            });

    }, []);
    // const [showAuthModal, setShowAuthModal] = useState(false);
    // const [authMode, setAuthMode] = useState("login");

    const handleOtherQuiz = () => {
        setOpenComingSoonDialog(true);
    };

    const [openLoginDialog, setOpenLoginDialog] =
        useState(false);

    const [openComingSoonDialog, setOpenComingSoonDialog] =
        useState(false);

    const handleStartQuiz = () => {
        const student = JSON.parse(localStorage.getItem("student"));

        if (student) {
            navigate("/instructions");
        } else {
            setOpenLoginDialog(true);
        }
    };

    return (

        <div className="Hero">

            <div className="Herosection">
                {student ? (
                    <section className="bhero">
                        <div className="bheroheader">
                            <TrendingUpIcon /> Personel Performance
                        </div>
                        <div className="qt">
                            <div className="qtb">
                                <ListAltIcon className="qticon" />
                            </div>
                            <div className="qtc">
                                <div className="qtch">Quizzes Taken</div>
                                <div className="qtcn">{performance.quizzes_taken}</div>
                                <div className="qtcm">Keep it up!</div>
                            </div>
                        </div>
                        <div className="as">
                            <div className="asb">
                                <CrisisAlertIcon className="asicon" />
                            </div>
                            <div className="qtc">
                                <div className="qtch">Quiz Passed</div>
                                <div className="qtcn">{performance.quizzes_passed}</div>
                                <div className="asm">Good job!</div>
                            </div>

                        </div>
                        <div className="ms">
                            <div className="msb">
                                <MilitaryTechIcon className="msicon" />
                            </div>
                            <div className="qtc">
                                <div className="qtch">Average Score</div>
                                <div className="qtcn">{performance.average_score}%</div>
                                <div className="msm">practise more!</div>
                            </div>

                        </div>
                        <div className="rank">
                            <div className="rankb">
                                <SmsFailedIcon className="rankicon" />
                            </div>
                            <div className="qtc">
                                <div className="qtch">Quiz Failed</div>
                                <div className="qtcn">{performance.quizzes_failed}</div>
                                <div className="rankm">need to learn!</div>
                            </div>

                        </div>
                    </section>
                ) : (
                    <section className="bhero">
                        <Typography
                            variant="h5"
                            sx={{
                                fontWeight: "bold",
                                mb: 2,
                                marginLeft: "15px",
                                marginTop: "10px",

                            }}
                        >
                            Personal Performance
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.secondary",
                                marginLeft: "20px",
                                marginTop: "-40px"
                            }}>
                            Please login to view your personal performance.
                        </Typography>
                        <Button variant="contained" className="lo"
                            onClick={() => navigate("/login")}
                            sx={{
                                height: "40px",
                                background: "1e293b",
                                borderRadius: "50px",
                                width: "300px",
                                marginLeft: "30px",
                                marginTop: "-40px"
                            }

                            }>log-in</Button>
                        <Button variant="contained" className="si"
                            onClick={() => navigate("/registration")}
                            sx={{
                                height: "40px",
                                background: "black",
                                borderRadius: "50px",
                                width: "300px",
                                marginLeft: "30px",
                                marginTop: "-30px"
                            }

                            }
                        >sign-up</Button>

                    </section>
                )}

                <img src={heroImage} alt="QuizMaster Hero" className="Heroimage" /></div>
            <div className="Herosection2">
                <div className="subjects">
                    <div className="subtitle">
                        <div className="pop"> <ImportContactsIcon />Popular Quizzes</div>
                        <div
                            className="view"
                            onClick={() => navigate("/quiz")}
                            style={{ cursor: "pointer" }}
                        >
                            View All <ChevronRightIcon className="viewicon" />
                        </div>
                    </div>
                    <div className="sub">
                        <div className="webdev">
                            <div className="webdevimg">
                                <img src={Webimg} alt="image" className="webim" />
                            </div>
                            <div className="webtext">Web Development</div>
                            <div className="webq">10questions</div>
                            <div className="webbutton"><Button variant="contained"
                                onClick={handleStartQuiz}
                                sx={{
                                    height: "30px",
                                    width: "70%",
                                    fontWeight: "bolder",
                                    fontSize: "10px",
                                    border: "2px solid #1e293b",
                                    backgroundColor: "white",
                                    color: "#1e293b;",
                                    marginTop: "20px",
                                    marginLeft: "10px",
                                    "&:hover": {
                                        backgroundColor: "#1e293b",
                                        color: "white"
                                    }

                                }}>Start Quiz</Button></div>
                        </div>
                        <div className="python">
                            <div className="pythonimg">
                                <img src={Pyimg} alt="pimage" className="pyim" />
                            </div>

                            <div className="pytext">Python </div>
                            <div className="webq">10questions</div>
                            <div className="webbutton"><Button variant="contained"
                                onClick={handleOtherQuiz}
                                sx={{
                                    height: "30px",
                                    width: "70%",
                                    fontWeight: "bolder",
                                    fontSize: "10px",
                                    border: "2px solid #1e293b,;",
                                    backgroundColor: "white",
                                    color: "#1e293b",
                                    marginTop: "20px",
                                    marginLeft: "10px",
                                    "&:hover": {
                                        backgroundColor: "#1e293b",
                                        color: "white"
                                    }

                                }}>Start Quiz</Button></div>
                        </div>

                        <div className="python">
                            <div className="pythonimg">
                                <img src={Pyimg} alt="pimage" className="pyim" />
                            </div>

                            <div className="pytext">Python </div>
                            <div className="webq">10questions</div>
                            <div className="webbutton"><Button variant="contained"
                                onClick={handleOtherQuiz}
                                sx={{
                                    height: "30px",
                                    width: "70%",
                                    fontWeight: "bolder",
                                    fontSize: "10px",
                                    border: "2px solid #1e293b,;",
                                    backgroundColor: "white",
                                    color: "#1e293b",
                                    marginTop: "20px",
                                    marginLeft: "10px",
                                    "&:hover": {
                                        backgroundColor: "#1e293b",
                                        color: "white"
                                    }

                                }}>Start Quiz</Button></div>
                        </div>
                        <div className="Java">
                            <div className="Javaimg">
                                <img src={Javaimg} alt="jmage" className="pyim" />
                            </div>
                            <div className="webtext">Java Script Basics</div>
                            <div className="webq">10questions</div>
                            <div className="webbutton"><Button variant="contained"
                                onClick={handleOtherQuiz}
                                sx={{
                                    height: "30px",
                                    width: "70%",
                                    fontWeight: "bolder",
                                    fontSize: "10px",
                                    border: "2px solid #1e293b;",
                                    backgroundColor: "white",
                                    color: "#1e293b;",
                                    marginTop: "20px",
                                    marginLeft: "10px",
                                    "&:hover": {
                                        backgroundColor: "#1e293b",
                                        color: "white"
                                    }

                                }}>Start Quiz</Button></div>
                        </div>
                        <div className="Database">
                            <div className="Databaseimg">
                                <img src={DBimg} alt="pimage" className="pyim" />
                            </div>
                            <div className="webtext">Database System</div>
                            <div className="webq">10questions</div>
                            <div className="webbutton"><Button variant="contained"
                                onClick={handleOtherQuiz}
                                sx={{
                                    height: "30px",
                                    width: "70%",
                                    fontWeight: "bolder",
                                    fontSize: "10px",
                                    border: "2px solid #1e293b ",
                                    backgroundColor: "white",
                                    color: "#1e293b",
                                    marginTop: "20px",
                                    marginLeft: "10px",
                                    "&:hover": {
                                        backgroundColor: "#1e293b",
                                        color: "white"
                                    }

                                }}>Start Quiz</Button></div>
                        </div>
                    </div>
                </div>
                {/* <div className="Performance">
                    <div className="Performancehead">
                        <div className="rr">
                            <LeaderboardIcon />Recent Results
                        </div>
                        <div className="vi">
                            View All<ChevronRightIcon />
                        </div>
                    </div>
                    <div className="allp">
                        <div className="webp">
                            <div className="webpimg"></div>

                            <div className="webptxt">Web Development</div>
                            <div className="webpm">0%</div>


                        </div>
                        <div className="pyp">
                            <div className="webpimg"></div>
                            <div className="webptxt">Python Programming</div>
                            <div className="pypm">0%</div>
                        </div>
                        <div className="jsp">
                            <div className="webpimg"></div>
                            <div className="webptxt">Java Script Basics</div>
                            <div className="webpm">0%</div>
                        </div>
                        <div className="dbp">
                            <div className="webpimg"></div>
                            <div className="webptxt">Database System</div>
                            <div className="webpm">0%</div>
                        </div>
                        <div className="cp">
                            <div className="webpimg"></div>
                            <div className="webptxt">C++ Programming</div>
                            <div className="webpm">0%</div>
                        </div>
                    </div>


                </div> */}
            </div>
            <Dialog
                open={openLoginDialog}
                onClose={() => setOpenLoginDialog(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "35px",
                        padding: "10px",
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "24px",
                        color: "#1e293b",
                    }}
                >
                    🔒 Login Required
                </DialogTitle>

                <DialogContent
                    sx={{
                        textAlign: "center",
                        fontSize: "16px",
                        color: "#555",
                        pb: 1,
                    }}
                >
                    Please login to start the quiz and track your performance.
                </DialogContent>

                <DialogActions
                    sx={{
                        justifyContent: "center",
                        gap: 2,
                        pb: 2,
                    }}
                >
                    <Button
                        variant="outlined"
                        onClick={() => setOpenLoginDialog(false)}
                        sx={{
                            borderRadius: "10px",
                            textTransform: "none",
                            width: "110px",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={() => {
                            setOpenLoginDialog(false);
                            navigate("/login");
                        }}
                        sx={{
                            background: "linear-gradient(135deg, #1e293b, #0f172a)",
                            borderRadius: "10px",
                            textTransform: "none",
                            width: "110px",
                            "&:hover": {
                                background: "white",
                                color: "black"
                            },
                        }}
                    >
                        Login
                    </Button>
                </DialogActions>
            </Dialog>
            <Dialog
                open={openComingSoonDialog}
                onClose={() => setOpenComingSoonDialog(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: "25px",
                        overflow: "hidden",
                        boxShadow: "0px 10px 35px rgba(0,0,0,0.25)",
                    },
                }}
            >
                {/* Header */}
                <DialogTitle
                    sx={{
                        background: "#1e293b",
                        color: "white",
                        textAlign: "center",
                        py: 3,
                    }}
                >
                    <div style={{ fontSize: "55px", marginBottom: "8px" }}>🚀</div>

                    <div
                        style={{
                            fontSize: "28px",
                            fontWeight: "bold",
                            letterSpacing: "1px",
                        }}
                    >
                        Coming Soon
                    </div>
                </DialogTitle>

                {/* Body */}
                <DialogContent
                    sx={{
                        textAlign: "center",
                        py: 4,
                        px: 4,
                    }}
                >
                    <h3
                        style={{
                            color: "#1e293b",
                            marginBottom: "15px",
                        }}
                    >
                        We're working on it!
                    </h3>

                    <p
                        style={{
                            color: "#64748b",
                            fontSize: "16px",
                            lineHeight: "1.8",
                        }}
                    >
                        This quiz is currently under development and will be available
                        very soon.
                        <br />
                        Thank you for your patience ❤️
                    </p>
                </DialogContent>

                {/* Footer */}
                <DialogActions
                    sx={{
                        justifyContent: "center",
                        pb: 3,
                    }}
                >
                    <Button
                        variant="contained"
                        onClick={() => setOpenComingSoonDialog(false)}
                        sx={{
                            px: 5,
                            py: 1.2,
                            borderRadius: "30px",
                            textTransform: "none",
                            fontSize: "16px",
                            fontWeight: "bold",
                            background:
                                "#1e293b",
                            transition: "0.3s",
                            "&:hover": {
                                transform: "scale(1.06)",
                                boxShadow: "0px 8px 20px rgba(12, 14, 18, 0.45)",
                                background:
                                    "#1e293b",
                            },
                        }}
                    >
                        ✨ Got It
                    </Button>
                </DialogActions>
            </Dialog>
        </div>



    );
}
export default Homepage;