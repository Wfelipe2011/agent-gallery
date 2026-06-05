import { createAgent } from "langchain";
import { z } from "zod";
import { model } from "./model";

const ContactInfo = z.object({
    name: z.string(),
    email: z.string(),
    phone: z.string(),
});

const agent = createAgent({
    model,
    responseFormat: ContactInfo,
});

const result = await agent.invoke({
    messages: [
        {
            role: "user",
            content: "Extract contact info from: John Doe, john@example.com, (555) 123-4567",
        },
    ],
});

console.log(result.structuredResponse);