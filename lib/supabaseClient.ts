//  ! ساخت کلاینت اتصال در کد :: نکست جی اس چظور به دیتابیس وصل بشه :
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// 👇 این کلاینت به ما اجازه میده با دیتابیس و سیستم لاگین حرف بزنیم
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
