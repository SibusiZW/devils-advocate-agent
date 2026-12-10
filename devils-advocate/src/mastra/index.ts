import { Mastra } from "@mastra/core";
import { devilsAdvocateAgent } from "./agents/devils-advocate-agent";
import { criticismWorkflow } from "./workflows/criticism-workflow";
import { LibSQLStore } from "@mastra/libsql";
import { VercelDeployer } from "@mastra/deployer-vercel";
import { chatRoute } from "@mastra/ai-sdk";

export const mastra = new Mastra({
  agents: { devilsAdvocateAgent },
  workflows: { criticismWorkflow },
  storage: new LibSQLStore({
    id: 'storage',
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_DATABASE_TOKEN!
  }),
  deployer: new VercelDeployer(),

  server: {
    cors: {
      origin: [
        "http://localhost:3000/"
      ],
      credentials: true
    },

    apiRoutes: [
      chatRoute({
        path: '/chat/:agentId',
        version: "v7",
        //agent: 'devils-advocate'
      })
    ]
  }
})