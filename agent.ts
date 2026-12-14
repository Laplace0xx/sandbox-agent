/*
* 
*  Basic Agent loop  
* 
* */

const ProviderKey = Bun.env.GROQ_API_KEY
if (!ProviderKey) {
  throw new Error("Provider key is missing in credentials file");
}

interface Message {
  id: number,
  payload: string
}

enum AgentState{
  running,
  completed,
  failed
}

const conversations: Message[] = [
  
];

let state: AgentState = AgentState.running;

do {
  // Take user input
  let userInput: string | null;
  if (conversations.length == 0) {
    userInput = prompt("Hello user, what would you like to talk about? ")
  } else {
    userInput = prompt("what else would you like to talk about? ")
  }
  // parse and send as request object to LLM
  const LLMRequest = (userInput: string) => {
    
  }
  // receive response object
  // unpack and format response 
  // conditions for terminating loop -> user ends convo, agent fails
}
while (state === AgentState.running);