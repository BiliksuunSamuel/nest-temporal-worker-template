import * as dotenv from 'dotenv';

dotenv.config();

export default () => ({
  temporalUrl: process.env.TEMPORAL_URL || 'localhost:7233',
});
