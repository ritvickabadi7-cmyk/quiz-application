import React from "react";
import "./quizpage.css"
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Button from '@mui/material/Button';
import ImportContactsIcon from '@mui/icons-material/ImportContacts';
import Webimg from "../assets/wbdevimg.png";
import Pyimg from "../assets/pyimg.png";
import Javaimg from "../assets/jsimg.png";
import DBimg from "../assets/dbimg.png";
import Cplus from "../assets/c++img.png";
import Cbasic from "../assets/cimg.png";
import Cash from "../assets/chashimg.png";
import Java from "../assets/javaimg.png"
import Reactimg from "../assets/reactimg.png"
import Mongo from "../assets/mongdbimg.png"
import html from "../assets/htmlimg.png";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
function Quizpage() {
    const navigate = useNavigate();
    const handleWebDevQuiz = () => {
        const student = JSON.parse(localStorage.getItem("student"));

        if (student) {
            navigate("/instructions");
        } else {
            setOpenLoginDialog(true);
        }
    };

    const handleOtherQuiz = () => {
        setOpenComingSoonDialog(true);
    };
    const [openLoginDialog, setOpenLoginDialog] = React.useState(false);
    const [openComingSoonDialog, setOpenComingSoonDialog] = React.useState(false);
    return (
        <div className="quizpage">
            <div className="Heading"></div>
            <div className="popularQuiz2">
                <div className="subtitle2">
                    <div className="pop2"> <ImportContactsIcon />Webdev Quizzes</div>
                    {/* <div className="view">View All <ChevronRightIcon className="viewicon" /></div> */}
                </div>
                <div className="sub2">
                    <div className="webdev2">
                        <div className="webdevimg2">
                            <img src={Webimg} alt="image" className="webim2" />
                        </div>
                        <div className="webtext2">Web development</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
                            onClick={handleWebDevQuiz}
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
                    <div className="python2">
                        <div className="pythonimg2">
                            <img src={html} alt="pimage" className="pyim2" />
                        </div>

                        <div className="pytext2">HTML</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Javaimg} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">Java Script</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Reactimg} alt="jmage" className="pyim" />
                        </div>
                        <div className="webtext2">React</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Mongo} alt="jmage" className="pyim" />
                        </div>
                        <div className="webtext2">MongoDB</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Database2">
                        <div className="Databaseimg2">
                            <img src={DBimg} alt="pimage" className="pyim2" />
                        </div>
                        <div className="webtext2">Database System</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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

            </div >
            <div className="popularQuiz2">
                <div className="subtitle2">
                    <div className="pop2"> <ImportContactsIcon />Programming Quizzes</div>
                    {/* <div className="view">View All <ChevronRightIcon className="viewicon" /></div> */}
                </div>
                <div className="sub2">
                    <div className="webdev2">
                        <div className="webdevimg2">
                            <img src={Cplus} alt="image" className="webim2" />
                        </div>
                        <div className="webtext2">C++ Program</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
                            onClick={handleOtherQuiz}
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
                    <div className="python2">
                        <div className="pythonimg2">
                            <img src={Pyimg} alt="pimage" className="pyim2" />
                        </div>

                        <div className="pytext2">Python</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Java} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">Java</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Cbasic} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">C program</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Javaimg} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">Java Script</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Database2">
                        <div className="Databaseimg2">
                            <img src={Cash} alt="pimage" className="pyim2" />
                        </div>
                        <div className="webtext2">C# Language</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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

            </div >
            <div className="popularQuiz2">
                <div className="subtitle2">
                    <div className="pop2"> <ImportContactsIcon />Programming Quizzes</div>
                    {/* <div className="view">View All <ChevronRightIcon className="viewicon" /></div> */}
                </div>
                <div className="sub2">
                    <div className="webdev2">
                        <div className="webdevimg2">
                            <img src={Cplus} alt="image" className="webim2" />
                        </div>
                        <div className="webtext2">C++ Program</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
                            onClick={handleOtherQuiz}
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
                    <div className="python2">
                        <div className="pythonimg2">
                            <img src={Pyimg} alt="pimage" className="pyim2" />
                        </div>

                        <div className="pytext2">Python</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Java} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">Java</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Cbasic} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">C program</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Java2">
                        <div className="Javaimg2">
                            <img src={Javaimg} alt="jmage" className="pyim2" />
                        </div>
                        <div className="webtext2">Java Script</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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
                    <div className="Database2">
                        <div className="Databaseimg2">
                            <img src={Cash} alt="pimage" className="pyim2" />
                        </div>
                        <div className="webtext2">C# Language</div>
                        <div className="webq2">10questions</div>
                        <div className="webbutton2"><Button variant="contained"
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

            </div >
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
                                color: "black",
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
export default Quizpage;