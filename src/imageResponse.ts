import { HumanMessage } from "@langchain/core/messages";
import { readFileSync } from "fs";
import { model } from "./model";
import { createAgent } from "langchain";

const imagePath = "galaxy-s22.png";
const imageData = readFileSync(imagePath, { encoding: "base64" });

const agent = createAgent({
    model
});

const result = await agent.invoke({
    messages: [
        new HumanMessage({
            content: [
                { type: "text", text: "Descreva o conteúdo desta imagem." },
                {
                    type: "image",
                    source_type: "base64",
                    mime_type: "image/jpeg",
                    data: imageData,
                },
            ],
        })
    ],
});

console.log(result.messages[result.messages.length - 1]!.content);
