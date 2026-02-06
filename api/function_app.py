import azure.functions as func
import logging
import json
import os
from anthropic import Anthropic
from pathlib import Path

app = func.FunctionApp(http_auth_level=func.AuthLevel.ANONYMOUS)

# Store conversations in memory (in production, use Azure Storage or Cosmos DB)
conversations = {}

def get_conversation(session_id):
    """Get or create conversation history for a session."""
    if session_id not in conversations:
        conversations[session_id] = []
    return conversations[session_id]

@app.route(route="chat", methods=["POST"])
def chat(req: func.HttpRequest) -> func.HttpResponse:
    """Handle chat messages."""
    logging.info('Processing chat request')
    
    try:
        # Get request body
        req_body = req.get_json()
        user_message = req_body.get('message')
        session_id = req_body.get('sessionId', 'default')
        
        if not user_message:
            return func.HttpResponse(
                json.dumps({"error": "No message provided"}),
                status_code=400,
                mimetype="application/json"
            )
        
        # Get API key from environment
        api_key = os.getenv('ANTHROPIC_API_KEY')
        if not api_key:
            return func.HttpResponse(
                json.dumps({"error": "API key not configured"}),
                status_code=500,
                mimetype="application/json"
            )
        
        # Initialize Anthropic client
        client = Anthropic(api_key=api_key)
        
        # Get conversation history
        conversation_history = get_conversation(session_id)
        
        # Add user message to history
        conversation_history.append({
            "role": "user",
            "content": user_message
        })
        
        # Call Claude API
        system_prompt = """You are an expert Azure Solutions Architect assistant. 
        Provide detailed, practical advice about Azure services, architecture patterns, 
        best practices, and cost optimization. Use clear explanations and examples."""
        
        response = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=4096,
            system=system_prompt,
            messages=conversation_history
        )
        
        assistant_message = response.content[0].text
        
        # Add assistant response to history
        conversation_history.append({
            "role": "assistant",
            "content": assistant_message
        })
        
        return func.HttpResponse(
            json.dumps({"response": assistant_message}),
            mimetype="application/json"
        )
        
    except Exception as e:
        logging.error(f"Error processing chat: {str(e)}")
        return func.HttpResponse(
            json.dumps({"error": str(e)}),
            status_code=500,
            mimetype="application/json"
        )

@app.route(route="clear", methods=["POST"])
def clear(req: func.HttpRequest) -> func.HttpResponse:
    """Clear conversation history for a session."""
    logging.info('Clearing conversation history')
    
    try:
        req_body = req.get_json()
        session_id = req_body.get('sessionId', 'default')
        
        if session_id in conversations:
            conversations[session_id] = []
        
        return func.HttpResponse(
            json.dumps({"success": True}),
            mimetype="application/json"
        )
        
    except Exception as e:
        logging.error(f"Error clearing history: {str(e)}")
        return func.HttpResponse(
            json.dumps({"error": str(e)}),
            status_code=500,
            mimetype="application/json"
        )

@app.route(route="history", methods=["GET"])
def history(req: func.HttpRequest) -> func.HttpResponse:
    """Get conversation history for a session."""
    logging.info('Getting conversation history')
    
    try:
        session_id = req.params.get('sessionId', 'default')
        conversation_history = get_conversation(session_id)
        
        return func.HttpResponse(
            json.dumps({"history": conversation_history}),
            mimetype="application/json"
        )
        
    except Exception as e:
        logging.error(f"Error getting history: {str(e)}")
        return func.HttpResponse(
            json.dumps({"error": str(e)}),
            status_code=500,
            mimetype="application/json"
        )
