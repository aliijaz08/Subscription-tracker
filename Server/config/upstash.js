import { Client as WorkerClient } from "@upstash/workflow";
import { QSTASH_URL, QSTASH_TOKEN } from "../config/env.js";

export const upstashWorker = new WorkerClient({
    url: QSTASH_URL,
    token: QSTASH_TOKEN,
});
