import type { IncomingMessage, ServerResponse } from "node:http"
import { handleVideoOembedRequest } from "../../src/server/videoHandler"

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  return handleVideoOembedRequest(req, res)
}

