import React, { useState } from 'react';
import './Chatbot.css'; // Assuming we'll add styles here

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Hello! How can I help you today?', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');

  const faqs = {
    'services': 'Team Fusion specializes in team-building workshops, corporate events, leadership development, communication training, and customized workplace improvement programs. All activities are psychology-based and designed to boost engagement and productivity.',
    'programs designed for': 'Our programs are suitable for organizations of all sizes—startups, SMEs, and large enterprises. We tailor each session based on your team’s goals, size, and challenges.',
    'workshops different': 'Our approach is backed by behavioral psychology. Instead of random fun games, we focus on meaningful activities that strengthen communication, collaboration, problem-solving, and overall workplace culture.',
    'customize': 'Yes! Every program can be fully customized—duration, activities, themes, group size, and outcomes can be tailored to match your organization’s goals.',
    'session last': 'Most workshops run between 2 hours to a full day. Multi-day retreats and long-term development programs are also available.',
    'events on-site or off-site': 'Both options are available. We can organize sessions at your office or arrange an off-site location for a more immersive experience.',
    'maximum number': 'We can handle small teams of 10 up to large groups of 500+. For very large teams, we deploy multiple facilitators to ensure smooth coordination.',
    'results': 'Organizations typically see improvement in: Team communication, Collaboration, Problem-solving, Employee morale, Productivity, Workplace culture, Leadership confidence.',
    'on-going training': 'We offer: ✔ One-time team-building events, ✔ Monthly/Quarterly training plans, ✔ Long-term skill development programs, ✔ Leadership coaching.',
    'book': 'You can book directly using the "Book" menu on the website or contact our team through the Contact page. We will schedule a consultation to understand your needs.',
    'pricing': 'We provide flexible packages based on: Group size, Duration, Type of activities, Customization level. You can visit the Packages page for full details.',
    'facilitators certified': 'Yes. Our facilitators come with years of experience in psychology, leadership training, HR development, and corporate learning.',
    'virtual': 'Yes, we offer online sessions for remote or hybrid teams using engaging digital activities.',
    'advance': 'Weekday bookings usually require 1–2 weeks notice. Weekend or large-scale events may require 3–4 weeks advance booking.',
    'company actually do': 'Hello! We help companies build stronger, happier, and more productive teams through professional team-building workshops, training programs, and customized corporate events.',
    'contact your team': 'You can reach us through the Contact page, submit the form, or use the phone/email provided. We respond quickly!',
    'workshops for small teams': 'Yes, absolutely! Even teams as small as 5–10 members can benefit from our customized sessions.',
    'online programs': 'Yes! We provide virtual team-building sessions for remote and hybrid teams.',
    'package to choose': 'Of course. Just contact us, and we’ll suggest the best package based on your team size, goals, and budget.',
    'schedule a session': 'Most sessions can be scheduled within 1–2 weeks, depending on availability.',
    'customize activities': 'Yes! Every workshop can be tailored to match your company’s needs, culture, and objectives.',
    'travel to different cities': 'Yes, we conduct sessions at your location, off-site venues, or anywhere your team needs.',
    'hi': 'Hello! How can I help you today?',
    'hello': 'Hi there! How may I assist you?'
  };

  const getResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    for (const key in faqs) {
      if (lowerInput.includes(key)) {
        return faqs[key];
      }
    }
    return "I'm sorry, I don't have an answer for that. Please try rephrasing your question or contact us directly.";
  };

  const handleSend = () => {
    if (input.trim()) {
      const userMessage = { text: input, sender: 'user' };
      setMessages(prev => [...prev, userMessage]);
      const botResponse = { text: getResponse(input), sender: 'bot' };
      setMessages(prev => [...prev, botResponse]);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          🤖
        </div>
      )}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <span>Team Fusion Chat</span>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about our services..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
