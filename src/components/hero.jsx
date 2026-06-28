import "./hero.css"
import Header from "./header"
import HeroVid from "../assets/hero-image.jpg"
import Sidebar from "./sidebar";
import {useState} from "react"

export default function Hero() {

    return(
    <>
    <Header />
    <div className="video-container">
        <div>   
            <div className="hero-container">
                <p>Achieve great things without losing focus!</p>
            </div>

            <div className="hero-button-container">
                <a className="hero-button button-yellow">Sign-in</a>
                <a className="hero-button button-blue">Learn more</a>
            </div>

            <div className="desc-card">
                <p>Stay organized and turn your ambitions into achievements. Track your daily tasks, set meaningful goals, and monitor your progress, all in one simple intuitive workspace. Build better habits and stay focused on what matters most.</p>
            </div>
        </div>

        <div>
            <img className="hero-image" src={HeroVid} alt="Hero" />
        </div>
    </div>
    
    {/* Features and Steps side by side */}
    <div className="features-grid-wrapper">
        {/* Features Column */}
        <div className="features-column">
            <p className="features-heading">Key Features :</p>
            
            <div className="card-div">
                <p>Goal Management</p>
            </div>
            
            <div className="card-div">
                <p>Smart Features</p>
            </div>
            
            <div className="card-div">
                <p>Easy add and removal</p>
            </div>
            
            <div className="card-div">
                <p>Analysis and Charts</p>
            </div>
        </div>

        {/* Steps Column */}
        <div className="steps-column">
            <p className="features-heading">How it works :</p>
            
            <div className="card-div card-blue">
                <p>Create a goal</p>
            </div>
            
            <div className="card-div card-blue">
                <p>Track daily progress</p>
            </div>
            
            <div className="card-div card-blue">
                <p>Achieve Milestone</p>
            </div>
            
            <div className="card-div card-blue">
                <p>Celebrate success</p>
            </div>
        </div>
    </div>

    <footer className="footer-container">
        <div className="footer-links">
            <a href="#">Learn More</a>
            <a href="#">Privacy Policy</a>
            <a href="#">About</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
            <a href="#">Credits</a>
        </div>

        <div className="copyright-text">
            © 2026 Gurmanpreet Singh <br />
            Made for educational purposes
        </div>
    </footer> 
    </>
    );
}