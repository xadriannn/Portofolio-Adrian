document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    menuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // AI Chat Assistant
    const chatToggle = document.getElementById('chat-toggle');
    const chatContainer = document.getElementById('chat-container');
    const minimizeChat = document.getElementById('minimize-chat');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    const sendMessage = document.getElementById('send-message');
    
    let isChatOpen = false;
    
    chatToggle.addEventListener('click', function() {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatContainer.classList.remove('hidden');
            chatContainer.classList.add('flex');
        } else {
            chatContainer.classList.add('hidden');
            chatContainer.classList.remove('flex');
        }
    });
    
    minimizeChat.addEventListener('click', function() {
        chatContainer.classList.add('hidden');
        chatContainer.classList.remove('flex');
        isChatOpen = false;
    });
    
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('flex');
        
        if (isUser) {
            messageDiv.classList.add('justify-end');
            messageDiv.innerHTML = `
                <div class="bg-purple-500/10 border border-purple-500/30 rounded-xl p-3 max-w-xs">
                    <p class="text-sm">${message}</p>
                </div>
            `;
        } else {
            messageDiv.classList.add('justify-start');
            messageDiv.innerHTML = `
                <div class="bg-gray-700/50 rounded-xl p-3 max-w-xs">
                    <p class="text-sm">${message}</p>
                </div>
            `;
        }
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    function getAIResponse(userMessage) {
        // Simple response logic - in a real app, you'd connect to an AI API
        const responses = [
            "I'd be happy to help with that. Could you provide more details about your project?",
            "That's an interesting question. Based on my knowledge, I recommend checking the portfolio section for similar projects.",
            "I understand your inquiry. The typical response time for new projects is 1-2 business days.",
            "For premium services, we offer expedited support. Would you like me to connect you with the contact form?",
            "That's a common request. Our luxury packages start at $10,000 depending on project scope."
        ];
        
        // Simple keyword matching
        if (userMessage.toLowerCase().includes('hi') || userMessage.toLowerCase().includes('hello')) {
            return "Hello! How can I assist you with your luxury project today?";
        } else if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('cost')) {
            return "Our services are tailored to each client's needs. For a detailed quote, please provide more information about your project requirements.";
        } else if (userMessage.toLowerCase().includes('contact')) {
            return "You can reach us directly through the contact form on this website, or by email at contact@luxuryportfolio.com.";
        } else if (userMessage.toLowerCase().includes('service') || userMessage.toLowerCase().includes('offer')) {
            return "We specialize in luxury UI/UX design, elite web development, premium mobile apps, and exclusive e-commerce solutions. Which service are you interested in?";
        }
        
        // Random response if no keywords matched
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    function handleSendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            addMessage(message, true);
            chatInput.value = '';
            
            // Simulate AI typing
            setTimeout(() => {
                const response = getAIResponse(message);
                addMessage(response);
            }, 1000);
        }
    }
    
    sendMessage.addEventListener('click', handleSendMessage);
    
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
    
    // Scroll animation
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeIn');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('section, .grid > div').forEach(section => {
        observer.observe(section);
    });
});