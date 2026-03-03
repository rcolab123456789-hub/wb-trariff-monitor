import { google } from 'googleapis';
import path from 'path';
import fs from 'fs';
import {authenticate} from '@google-cloud/local-auth';

async function create(title: string) {
  const auth = await authenticate({
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    keyfilePath: path.join(process.cwd(), 'credentials.json'),
  });

  // Create a new Sheets API client.
  const service = google.sheets({version: 'v4', auth});

  // The resource body for creating a new spreadsheet.
  const requestBody = {
    properties: {
      title,
    },
  };

  // Create the new spreadsheet.
  let result = await service.spreadsheets.create({
    requestBody,
    fields: 'spreadsheetId',
  });

  return result.data.spreadsheetId;
}