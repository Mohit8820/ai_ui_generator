// src/inngest/functions.ts
import { inngest } from "./client";

import { gemini, createAgent } from "@inngest/agent-kit";

export const processTask = inngest.createFunction(
  { id: "process-task", triggers: { event: "app/task.created" } },
  async ({ event, step }) => {
    // const result = await step.run("handle-task", async () => {
    //   return { processed: true, id: event.data.id };
    // });

    // await step.sleep("pause", "5s");

    const helloAgent = createAgent({
      name: "hello-agent",
      description: "A simple agent that say hello",
      system: "You are a helpful assistant, always greet with enthusiasm",
      model: gemini({ model: "gemini-2.5-flash" }),
    });

    // return { message: "worked inngest" };

    const { output } = await helloAgent.run("Say hello to user");
    return {
      message: output[0].content,
    };
  }
);
