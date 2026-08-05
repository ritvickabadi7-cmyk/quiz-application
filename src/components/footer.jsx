import React from "react";
import "./footer.css";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
} from "@mui/material";

import {
  Facebook,
  GitHub,
  LinkedIn,
  Email,
} from "@mui/icons-material";


const Footer = () => {
  return (
    <Box component="footer" className="footer">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Typography variant="h4" className="footer-logo">
              Aptitude Application
            </Typography>

            <Typography className="footer-text">
              Challenge yourself with fun quizzes, improve your knowledge,
              and compete with friends anytime, anywhere.
            </Typography>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={2}>
            <div className="quick">
              <Typography variant="h6" className="footer-heading">
                Quick Links
              </Typography>

              <Link href="/" className="footer-link">Home</Link>
              <Link href="/quiz" className="footer-link">Quiz</Link>

              <Link href="/results-history" className="footer-link">results</Link>
            </div>

          </Grid>

          {/* Support */}
          <Grid item xs={6} md={3}>
            <Typography variant="h6" className="footer-heading">
              Support
            </Typography>

            <Link href="/faq" className="footer-link">FAQ</Link>
            <Link href="/privacy" className="footer-link">Privacy Policy</Link>
            <Link href="/terms" className="footer-link">Terms</Link>
            <Link href="/contact" className="footer-link">Contact</Link>
          </Grid>

          {/* Social */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" className="footer-heading">
              Connect
            </Typography>

            <div className="social-icons">
              <IconButton className="icon">
                <Facebook />
              </IconButton>

              <IconButton className="icon">
                <GitHub />
              </IconButton>

              <IconButton className="icon">
                <LinkedIn />
              </IconButton>

              <IconButton className="icon">
                <Email />
              </IconButton>
            </div>

            <Typography className="footer-text">
              support@quizmaster.com
            </Typography>
          </Grid>
        </Grid>

        <Divider className="footer-divider" />

        <Typography align="center" className="copyright">
          © {new Date().getFullYear()} QuizMaster. All Rights Reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;