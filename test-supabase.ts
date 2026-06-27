import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://dummy.supabase.co';
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy';
const supabase = createClient(url, key);

async function test() {
  const { data, error } = await supabase.from('posts').select('*').limit(1);
  console.log("data:", data, "error:", error);
  
  const { data: insertData, error: insertError } = await supabase.from('posts').insert([{
    title: 'test', slug: 'test', excerpt: 'test', content: 'test', category: 'Culture',
    date: '2026-06-27', imageUrl: 'http', author: 'test', readTime: '5 min read'
  }]);
  console.log("insert error:", JSON.stringify(insertError, null, 2));
}
test();
