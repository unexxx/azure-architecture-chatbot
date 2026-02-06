// Get session ID from localStorage or create new one
let sessionId = localStorage.getItem('sessionId') || generateSessionId();
localStorage.setItem('sessionId', sessionId);

function generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

async function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Disable input and button
    input.disabled = true;
    document.getElementById('sendBtn').disabled = true;
    
    // Add user message to chat
    addMessage(message, 'user');
    input.value = '';
    
    // Show loading indicator
    const loadingId = showLoading();
    
    try {
        // Call Azure Function backend
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                sessionId: sessionId
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Remove loading indicator
        removeLoading(loadingId);
        
        // Add assistant response
        addMessage(data.response, 'assistant');
        
    } catch (error) {
        console.error('Error:', error);
        removeLoading(loadingId);
        addMessage('Sorry, I encountered an error. Please try again.', 'assistant');
    }
    
    // Re-enable input and button
    input.disabled = false;
    document.getElementById('sendBtn').disabled = false;
    input.focus();
}

function addMessage(text, role) {
    const chatContainer = document.getElementById('chatContainer');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Use markdown for assistant messages, plain text for user
    if (role === 'assistant' && typeof marked !== 'undefined') {
        // Configure marked options
        marked.setOptions({
            breaks: true,
            gfm: true,
            headerIds: false,
            mangle: false
        });
        contentDiv.innerHTML = marked.parse(text);
    } else {
        contentDiv.textContent = text;
    }
    
    messageDiv.appendChild(contentDiv);
    chatContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function showLoading() {
    const chatContainer = document.getElementById('chatContainer');
    const loadingDiv = document.createElement('div');
    const loadingId = 'loading_' + Date.now();
    loadingDiv.id = loadingId;
    loadingDiv.className = 'message assistant';
    loadingDiv.innerHTML = `
        <div class="message-content loading">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatContainer.appendChild(loadingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return loadingId;
}

function removeLoading(loadingId) {
    const loadingDiv = document.getElementById(loadingId);
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

async function clearHistory() {
    if (!confirm('Are you sure you want to clear your chat history?')) {
        return;
    }
    
    try {
        await fetch('/api/clear', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                sessionId: sessionId
            })
        });
        
        // Clear chat container except welcome message
        const chatContainer = document.getElementById('chatContainer');
        chatContainer.innerHTML = `
            <div class="message assistant">
                <div class="message-content">
                    Hello! I'm your Azure Solutions Architect assistant. Ask me anything about Azure architecture, services, best practices, or design patterns. How can I help you today?
                </div>
            </div>
        `;
        
        // Generate new session ID
        sessionId = generateSessionId();
        localStorage.setItem('sessionId', sessionId);
        
    } catch (error) {
        console.error('Error clearing history:', error);
        alert('Failed to clear history. Please try again.');
    }
}

// Load chat history on page load
async function loadHistory() {
    try {
        const response = await fetch(`/api/history?sessionId=${sessionId}`);
        if (response.ok) {
            const data = await response.json();
            if (data.history && data.history.length > 0) {
                const chatContainer = document.getElementById('chatContainer');
                // Clear container but keep a welcome message if no history
                chatContainer.innerHTML = '';
                
                data.history.forEach(msg => {
                    addMessage(msg.content, msg.role);
                });
            }
        }
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

// Load history when page loads
window.addEventListener('load', loadHistory);
