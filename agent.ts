/*
* 
*  Basic Agent loop  
* 
* */

const providerKey = Bun.env.GROQ_API_KEY;

if (!providerKey) {
  throw new Error("LLM provider key is missing")
}

