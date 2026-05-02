"use server";

import { inngest } from "@/inngest/client";

// Function to invoke the inngest function
export const invokeIngest = async () => {
  try {
    await inngest.send({
      name: "app/task.created",
    });
  } catch (error) {
    console.error("Error during inngest invocation:", error);
    throw error;
  }
};
