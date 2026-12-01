import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import { supabase } from '@/lib/supabase';

const DEFAULT_SETTINGS = {
  social_links: {
    github: 'https://github.com/manthnnnn',
    linkedin: 'https://www.linkedin.com/in/manthan-kadam06',
    whatsapp: 'https://wa.me/918799814256',
    website: 'https://submitkit.in',
  },
};

async function isAdmin() {
  const store = await cookies();
  const token = store.get('admin_token')?.value;
  if (!token) return false;
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    await jwtVerify(token, secret);
    return true;
  } catch { return false; }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');

  if (!supabase) {
    if (key && DEFAULT_SETTINGS[key]) {
      return NextResponse.json({ key, value: DEFAULT_SETTINGS[key] });
    }
    return NextResponse.json(key ? null : []);
  }

  try {
    let query = supabase.from('settings').select('*');
    if (key) query = query.eq('key', key).single();
    const { data, error } = await query;
    if (error && key && DEFAULT_SETTINGS[key]) {
      return NextResponse.json({ key, value: DEFAULT_SETTINGS[key] });
    }
    if (!data && key && DEFAULT_SETTINGS[key]) {
      return NextResponse.json({ key, value: DEFAULT_SETTINGS[key] });
    }
    return NextResponse.json(data || null);
  } catch {
    if (key && DEFAULT_SETTINGS[key]) {
      return NextResponse.json({ key, value: DEFAULT_SETTINGS[key] });
    }
    return NextResponse.json(null);
  }
}

export async function PATCH(request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (!supabase) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
  }
  const { key, value } = await request.json();
  const { data, error } = await supabase
    .from('settings')
    .upsert({ key, value }, { onConflict: 'key' })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
