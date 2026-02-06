import anthropic
import os
import json
from pathlib import Path

class AzureArchitectureBot:
    def __init__(self, api_key: str, history_file: str = "conversation_history.json"):
        self.client = anthropic.Anthropic(api_key=api_key)
        self.history_file = Path(history_file)
        self.conversation_history = self._load_history()
    
    def _load_history(self):
        """Load conversation history from file if it exists."""
        if self.history_file.exists():
            try:
                with open(self.history_file, 'r') as f:
                    return json.load(f)
            except Exception as e:
                print(f"Could not load history: {e}")
                return []
        return []
    
    def _save_history(self):
        """Save conversation history to file."""
        try:
            with open(self.history_file, 'w') as f:
                json.dump(self.conversation_history, f, indent=2)
        except Exception as e:
            print(f"Could not save history: {e}")
    
    def clear_history(self):
        """Clear conversation history."""
        self.conversation_history = []
        if self.history_file.exists():
            self.history_file.unlink()
        print("Conversation history cleared!")
        
    def chat(self, user_message: str) -> str:
        self.conversation_history.append({
            "role": "user",
            "content": user_message
        })
        
        system_prompt = """You are an expert Azure Solutions Architect assistant."""
        
        response = self.client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=4096,
            system=system_prompt,
            messages=self.conversation_history
        )
        
        assistant_message = response.content[0].text
        self.conversation_history.append({
            "role": "assistant",
            "content": assistant_message
        })
        
        # Save history after each exchange
        self._save_history()
        
        return assistant_message

if __name__ == "__main__":
    api_key = os.getenv("ANTHROPIC_API_KEY", "your-api-key-here")
    bot = AzureArchitectureBot(api_key=api_key)
    
    print("Azure Architecture Chatbot initialized!")
    
    # Show if previous conversation was loaded
    if bot.conversation_history:
        print(f"📜 Loaded {len(bot.conversation_history)} previous messages")
    
    print("Ask me about Azure architecture solutions")
    print("Commands: 'quit'/'exit' to stop, 'clear' to reset history\n")
    
    while True:
        user_input = input("You: ").strip()
        
        if user_input.lower() in ['quit', 'exit', 'bye']:
            print("Goodbye!")
            break
        
        if user_input.lower() == 'clear':
            bot.clear_history()
            continue
            
        if not user_input:
            continue
            
        try:
            response = bot.chat(user_input)
            print(f"\nAssistant: {response}\n")
        except Exception as e:
            print(f"Error: {e}")
            break
