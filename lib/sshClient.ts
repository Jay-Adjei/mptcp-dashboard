import { Client, ConnectConfig } from 'ssh2';

/**
 * Executes a command on the remote OpenMPTCProuter server via SSH.
 * 
 * @param command - The bash/CLI command to run on the router.
 * @returns A promise that resolves with the standard output (stdout) of the command.
 */
export const executeCommand = (command: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const conn = new Client();

    // Connection credentials fetched securely from the .env file
    const config: ConnectConfig = {
      host: process.env.ROUTER_HOST || '127.0.0.1',
      port: Number(process.env.ROUTER_PORT) || 22,
      username: process.env.ROUTER_USER || 'root',
      // For production, consider swapping password for privateKey authentication
      password: process.env.ROUTER_PASSWORD, 
      readyTimeout: 5000,
    };

    conn.on('ready', () => {
      // Execute the requested command once connected
      conn.exec(command, (err, stream) => {
        if (err) {
          conn.end();
          return reject(err);
        }

        let output = '';
        let errorOutput = '';

        // Collect standard output
        stream.on('data', (data: Buffer) => {
          output += data.toString();
        });

        // Collect error output
        stream.stderr.on('data', (data: Buffer) => {
          errorOutput += data.toString();
        });

        // Handle stream closure and resolve/reject the promise
        stream.on('close', (code: number, signal: string) => {
          conn.end();
          if (code !== 0) {
            reject(new Error(`Command failed with code ${code}. Error: ${errorOutput}`));
          } else {
            resolve(output.trim());
          }
        });
      });
    }).on('error', (err) => {
      reject(new Error(`SSH Connection Error: ${err.message}`));
    }).connect(config);
  });
};