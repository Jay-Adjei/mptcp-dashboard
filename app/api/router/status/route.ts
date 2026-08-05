import { NextResponse } from 'next/server';
import { executeCommand } from '@/lib/sshClient';

export async function GET() {
  try {
    // Attempt to execute the command to get the router status
    // Assuming omr-tracker returns JSON data based on instructions
    const stdout = await executeCommand('omr-tracker');
    const data = JSON.parse(stdout);
    
    return NextResponse.json({
      status: 'success',
      data
    });
  } catch (error) {
    console.error('Error fetching router status via SSH:', error);
    
    // Return a 500 error if the connection fails or command times out
    return NextResponse.json(
      { 
        status: 'error', 
        message: 'Failed to connect to the router or execute command.' 
      },
      { status: 500 }
    );
  }
}
