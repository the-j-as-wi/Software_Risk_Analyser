
import api from "./axios";
import API_ENDPOINTS from "./endpoints";

export const uploadRequirementsFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    API_ENDPOINTS.SCANS.UPLOAD,
    formData
  );

  return response.data;
};