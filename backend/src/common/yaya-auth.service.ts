import { Injectable } from '@nestjs/common';
import axios, { AxiosRequestConfig } from 'axios';
import * as crypto from 'crypto';

@Injectable()
export class YayaAuthService {
  private readonly baseUrl = 'https://sandbox.yayawallet.com';
  private readonly apiKey = process.env.YAYA_API_KEY;
  private readonly apiSecret = process.env.YAYA_API_SECRET;

  private async request(method: 'GET' | 'POST', endpoint: string, body: any = {}) {
    if (!this.apiKey || !this.apiSecret) {
      throw new Error('API Key or Secret not defined in environment variables.');
    }

    const timestamp = Date.now().toString();
    const bodyString = method === 'POST' ? JSON.stringify(body) : '';
    const prehash = `${timestamp}${method.toUpperCase()}${endpoint}${bodyString}`;

    // Correct: base64 encoding
    const signature = crypto
      .createHmac('sha256', this.apiSecret)
      .update(prehash)
      .digest('base64');

    const config: AxiosRequestConfig = {
      method,
      url: `${this.baseUrl}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
        'YAYA-API-KEY': this.apiKey,
        'YAYA-API-TIMESTAMP': timestamp,
        'YAYA-API-SIGN': signature,
      },
      data: method === 'POST' ? body : undefined,
    };

    try {
      const response = await axios(config);
      return response.data;
    } catch (error: any) {
      console.error('--- YaYa API Request ---');
      console.log('Method:', method, 'Endpoint:', endpoint, 'Timestamp:', timestamp);
      console.log('Payload:', body);
      console.log('Prehash String:', prehash);
      console.log('Signature:', signature);
      console.error('--- YaYa Response Error ---');
      console.error(error.response?.data || error.message);
      throw new Error(
        `Request failed with status ${error.response?.status}, Data: ${JSON.stringify(
          error.response?.data,
        )}, Message: ${error.message}`,
      );
    }
  }

  async signedPost(endpoint: string, body: any) {
    return this.request('POST', endpoint, body);
  }

  async signedGet(endpoint: string) {
    return this.request('GET', endpoint);
  }
}
