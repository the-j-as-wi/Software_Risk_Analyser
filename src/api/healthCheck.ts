
import api from "./axios";
import API_ENDPOINTS from "./endpoints";

export const checkBackendHealth = async () => {
  try {
    const response = await api.get(API_ENDPOINTS.HEALTH);

    return {
      connected: true,
      data: response.data,
    };
  } catch (error) {
    console.error("Backend connection failed:", error);

    return {
      connected: false,
      data: null,
    };
  }
};
