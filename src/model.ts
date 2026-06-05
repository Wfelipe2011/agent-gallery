import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({
    model: "gemma-4",
    apiKey: process.env.OPENAI_API_KEY,
    configuration: {
        baseURL: process.env.OPENAI_BASE_URL,
    },
});

export { model };