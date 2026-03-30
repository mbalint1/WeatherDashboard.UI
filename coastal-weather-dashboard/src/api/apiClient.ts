import axios from 'axios';
import type { IPublicClientApplication } from '@azure/msal-browser';

// In dev the Vite proxy forwards /api/* to VITE_API_BASE_URL, so use a relative base.
// In production set baseURL back to the full origin.
const BASE_URL = import.meta.env.DEV ? '' : import.meta.env.VITE_API_BASE_URL;

export function createApiClient(_msalInstance: IPublicClientApplication) {
  const client = axios.create({
    baseURL: BASE_URL,
    headers: { 'X-Api-Key': import.meta.env.VITE_API_KEY },
  });

  // TODO: re-enable token acquisition when API auth is restored
  // client.interceptors.request.use(async (config) => {
  //   const accounts = msalInstance.getAllAccounts();
  //   if (accounts.length === 0) throw new Error('No authenticated account');
  //
  //   const result = await msalInstance.acquireTokenSilent({
  //     ...loginRequest,
  //     account: accounts[0],
  //   });
  //
  //   config.headers.Authorization = `Bearer ${result.accessToken}`;
  //   return config;
  // });

  return client;
}