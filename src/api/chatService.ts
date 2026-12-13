import api from "./axios";
import API_ENDPOINTS from "./endpoints";

export const sendAssistantMessage = async (
  question: string,
  scanResult: Record<string, unknown>
) => {
  const response = await api.post(API_ENDPOINTS.ASSISTANT.CHAT, {
    question,
    scan_result: scanResult,
  });

  return response.data;
};