module.exports = {
  apps: [
    {
      name: 'notes-app-backend',
      script: './backend/server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'production',
        PORT: process.env.PORT || 5000,
      },
    },
  ],
};
