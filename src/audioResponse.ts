import { HumanMessage } from "@langchain/core/messages";
import { readFileSync } from "fs";
import { model } from "./model";
import { createAgent } from "langchain";

const audioPath = "teste-audio.wav";
const audioData = readFileSync(audioPath, { encoding: "base64" });

const agent = createAgent({
    model
});

const result = await agent.invoke({
    messages: [
        new HumanMessage({
            content: [
                {
                    type: "audio",
                    source_type: "base64",
                    mime_type: "audio/wav",
                    data: audioData,
                },
            ],
        })
    ],
});

console.log(result.messages[result.messages.length - 1]!.content);
