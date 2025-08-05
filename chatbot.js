// This is a custom chatbot implementation.
// The "upload" and "legal" features are simulated on the frontend.
// To make them functional, you would need a backend server to handle
// image processing and API calls for legal data.

document.addEventListener('DOMContentLoaded', () => {
    // Floating Chatbot Button
    const chatbotButton = document.createElement('div');
    chatbotButton.id = 'safebot-widget-btn';
    chatbotButton.innerHTML = '💬';
    document.body.appendChild(chatbotButton);

    // Chatbot Container
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'safebot-widget-container';
    chatbotContainer.style.display = 'none'; // Initially hidden
    chatbotContainer.innerHTML = `
        <div class="chat-header">
            <h4>SafeBot Chat</h4>
            <span class="close-btn">&times;</span>
        </div>
        <div class="chat-body" id="chatBody">
            <div class="chat-message bot-message">Hello! I am SafeBot. How can I help you today?</div>
        </div>
        <div class="chat-input-area">
            <button id="uploadBtn" class="chat-btn upload-btn" title="Upload Screenshot">
                <img src="https://cdn-icons-png.flaticon.com/512/820/820718.png" alt="Upload" style="width: 20px;">
            </button>
            <input type="text" id="chatInput" placeholder="Type a message..." autocomplete="off">
            <button id="sendBtn" class="chat-btn send-btn">
                <img src="https://cdn-icons-png.flaticon.com/512/4467/4467362.png" alt="Send" style="width: 20px;">
            </button>
            <input type="file" id="fileInput" accept="image/*" style="display: none;">
        </div>
        <div class="quick-actions">
            <button id="legalInfoBtn" class="quick-action-btn">Indian Cyber Laws</button>
        </div>
    `;
    document.body.appendChild(chatbotContainer);

    // Get elements
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const closeBtn = chatbotContainer.querySelector('.close-btn');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');
    const legalInfoBtn = document.getElementById('legalInfoBtn');

    // Toggle chatbot visibility
    chatbotButton.addEventListener('click', () => {
        chatbotContainer.style.display = chatbotContainer.style.display === 'none' ? 'flex' : 'none';
        chatbotButton.innerHTML = chatbotContainer.style.display === 'none' ? '💬' : '&times;';
    });

    closeBtn.addEventListener('click', () => {
        chatbotContainer.style.display = 'none';
        chatbotButton.innerHTML = '💬';
    });

    // Helper function to create chat messages
    function addMessageToChat(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${type}`;
        messageDiv.innerText = text;
        chatBody.appendChild(messageDiv);
        chatBody.scrollTop = chatBody.scrollHeight; // Scroll to bottom
    }

    // Helper function for simulated bot response
    function getBotResponse(userMessage) {
        // Simulate a backend call and response
        setTimeout(() => {
            const botMessage = `I'm a simple bot. You said: "${userMessage}". My advanced features are still in development.`;
            addMessageToChat(botMessage, 'bot-message');
        }, 1000);
    }

    // Send button and Enter key functionality
    function sendMessage() {
        const userMessage = chatInput.value.trim();
        if (userMessage) {
            addMessageToChat(userMessage, 'user-message');
            chatInput.value = '';
            
            addMessageToChat('SafeBot is typing...', 'typing-indicator');
            setTimeout(() => {
                const typingIndicator = document.querySelector('.typing-indicator');
                if (typingIndicator) {
                    typingIndicator.remove();
                }
                getBotResponse(userMessage);
            }, 1500);
        }
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Simulated Screenshot Upload
    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.style.maxWidth = '100%';
                img.style.borderRadius = '5px';
                
                const messageDiv = document.createElement('div');
                messageDiv.className = 'chat-message user-message';
                messageDiv.innerHTML = '<strong>Screenshot Uploaded:</strong>';
                messageDiv.appendChild(img);
                chatBody.appendChild(messageDiv);
                chatBody.scrollTop = chatBody.scrollHeight;

                addMessageToChat('SafeBot is analyzing the screenshot...', 'typing-indicator');
                setTimeout(() => {
                    const typingIndicator = document.querySelector('.typing-indicator');
                    if (typingIndicator) {
                        typingIndicator.remove();
                    }
                    addMessageToChat('Screenshot received. Our system is still in development, but a real bot would analyze this for phishing or other threats!', 'bot-message');
                }, 2000);
            };
            reader.readAsDataURL(file);
        }
    });

    // Simulated Legal Info
    legalInfoBtn.addEventListener('click', () => {
        addMessageToChat('Retrieving Indian Cyber Law information...', 'bot-message');
        
        addMessageToChat('SafeBot is typing...', 'typing-indicator');
        setTimeout(() => {
            const typingIndicator = document.querySelector('.typing-indicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
            const legalMessage = `
                <p><strong>Indian Constitution - Article 21 (Right to Privacy) and IT Act 2000:</strong></p>
                <p>The right to privacy is a fundamental right, and the IT Act of 2000 provides legal framework for cyber crimes in India. This includes rules against:</p>
                <ul>
                    <li><strong>Section 66C:</strong> Identity Theft.</li>
                    <li><strong>Section 66D:</strong> Cheating by personation using a computer resource.</li>
                    <li><strong>Section 67:</strong> Publishing or transmitting obscene material in electronic form.</li>
                </ul>
                <p>If you face a cyber threat, it's crucial to report it to the nearest cyber cell.</p>
            `;
            addMessageToChat(legalMessage, 'bot-message');
        }, 2000);
    });
});