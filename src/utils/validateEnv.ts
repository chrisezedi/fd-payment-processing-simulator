import logger from './logger';

export const validateEnv = () => {
    const requiredEnvVars = ['PORT'];
    const missingVars: string[] = [];

    for (const envVar of requiredEnvVars) {
        if (!process.env[envVar]) {
            missingVars.push(envVar);
        }
    }

    if (missingVars.length > 0) {
        logger.error('Missing required environment variables', { missingVars });
        console.error(`Error: Missing required environment variables: ${missingVars.join(', ')}`);
        process.exit(1);
    }

    logger.info('Environment variables validated successfully');
};
