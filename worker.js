// Cloudflare Worker: phục vụ /api/gold, còn lại là file của app
// Đọc bảng giá Bảo Tín Mạnh Hải, lấy dòng "Kim Gia Bảo 24K", cột "Mua vào" (nghìn đồng/chỉ -> đồng/chỉ).
async function gold() {
  const headers = { 'content-type': 'application/json', 'cache-control': 'public, max-age=600' };
  try {
    const r = await fetch('https://baotinmanhhai.vn/bang-gia-vang', {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; ViThangApp/1.0)', 'accept-language': 'vi' },
    });
    if (!r.ok) throw new Error('http ' + r.status);
    const html = await r.text();
    const text = html
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<[^>]+>/g, '|')
      .replace(/&nbsp;/g, ' ');
    const parts = text.split('|').map((x) => x.trim()).filter(Boolean);
    const i = parts.findIndex((x) => x === 'Kim Gia Bảo 24K');
    if (i < 0) throw new Error('không thấy dòng Kim Gia Bảo 24K');
    const nums = parts.slice(i + 1, i + 8).filter((x) => /^\d{1,3}(\.\d{3})*$/.test(x));
    const buy = parseInt((nums[0] || '').replace(/\./g, ''), 10) * 1000;
    const sell = parseInt((nums[1] || '').replace(/\./g, ''), 10) * 1000;
    if (!(buy > 1e6 && buy < 1e8)) throw new Error('giá không hợp lệ');
    const m = text.match(/Cập nhật lúc\s*(\d{4}-\d{2}-\d{2} \d{2}:\d{2})/);
    return new Response(JSON.stringify({ buy, sell: sell > 0 ? sell : null, updatedAt: m ? m[1] : null }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e.message || e) }), { status: 502, headers: { ...headers, 'cache-control': 'no-store' } });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/gold') return gold();
    return env.ASSETS.fetch(request);
  },
};
