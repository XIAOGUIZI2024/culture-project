import { NextRequest } from 'next/server';
import { verifyAdminToken } from './auth';

export async function verifyAdmin(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get('admin_token')?.value;
  if (!token) return false;
  const payload = await verifyAdminToken(token);
  return payload !== null;
}
