import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const FULL_URI = process.env.MONGODB_URI || '';
const CLUSTER_URL = FULL_URI.split('.net/')[0] + '.net';
const URI_PARAMS = FULL_URI.split('?')[1] || 'retryWrites=true&w=majority&appName=Cluster0';

export const connectToDB = (dbName: string) => {
  const uri = `${CLUSTER_URL}/${dbName}?${URI_PARAMS}`;
  return mongoose.createConnection(uri);
};

console.log('--- 🛡️ Initializing Crystal Strategic Data Hub ---');
export const lithiumDB = connectToDB('Lithium_Ion_Storage_Vault');
export const solidStateDB = connectToDB('Solid_State_Research_Vault');
export const magneticDB = connectToDB('Magnetic_Hyperthermia_Vault');
export const superCapDB = connectToDB('Super_Capacitor_Vault');
export const identityDB = connectToDB('Researcher_Identity_Vault');
export const commsDB = connectToDB('Communication_Hub_Vault');

const connections = [
  { name: 'Lithium', conn: lithiumDB },
  { name: 'Solid State', conn: solidStateDB },
  { name: 'Magnetic', conn: magneticDB },
  { name: 'Supercapacitor', conn: superCapDB },
  { name: 'Identity', conn: identityDB },
  { name: 'Communications', conn: commsDB }
];

connections.forEach(({ name, conn }) => {
  conn.on('connected', () => console.log(`✅ [${name}] Vault Synced`));
  conn.on('error', (err: any) => console.error(`❌ [${name}] Link Failure:`, err.message));
});
