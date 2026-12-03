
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

export const scanGithubRepository = async (repositoryUrl: string) => {
  const response = await api.post(
    API_ENDPOINTS.SCANS.GITHUB,
    {
      repository_url: repositoryUrl,
    }
  );

  return response.data;
};