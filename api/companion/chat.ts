import type { IncomingMessage, ServerResponse } from "node:http"
import { handleCompanionChatRequest } from "../../src/server/companionHandler"

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  return handleCompanionChatRequest(req, res)
}

