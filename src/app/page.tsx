import { NextResponse } from 'next/server';

// Redirect root to default locale
export function GET() {
  return NextResponse.redirect(new URL('/zh', 'http://localhost:3000'));
}
