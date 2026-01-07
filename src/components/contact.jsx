import React from 'react';
import './style.css';
import profileImg from './my image.jpeg';

export default function Contact(){

    return (
        <div className="contact">
            <div className="contact-card">
                <div className="contact-img">
                   
                    <img src={profileImg} alt="Ayush Raj" />
                </div>
                <div className="contact-info">
                    <h2>Ayush Raj</h2>
                    <p><strong>ID:</strong> 2500030753</p>
                    <p><strong>Degree:</strong> B.Tech (CSE)</p>
                    <p><strong>Email:</strong>2500030753@gmail.com</p>
                    <p><strong>Phone:</strong>7877351064</p>
                    <p><strong>Address:</strong> KL university KGH hostel</p>
                </div>
            </div>
        </div>
    );
}
