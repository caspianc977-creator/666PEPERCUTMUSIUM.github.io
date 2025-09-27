import { useState } from 'react';

export default function SuggestionForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [content, setContent] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    if (!name || !contact || !content) {
      setError('请填写所有字段');
      return;
    }
    // 存储到 localStorage
    const old = JSON.parse(localStorage.getItem('suggestions') || '[]');
    old.push({ name, contact, content, time: Date.now() });
    localStorage.setItem('suggestions', JSON.stringify(old));
    setSuccess(true);
    setName('');
    setContact('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 max-w-md mx-auto my-8">
      <h2 className="text-xl font-bold mb-4">提交您的建议/信息</h2>
      <div className="mb-3">
        <label className="block mb-1 font-medium">姓名</label>
        <input className="w-full border rounded px-3 py-2" value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">联系方式</label>
        <input className="w-full border rounded px-3 py-2" value={contact} onChange={e => setContact(e.target.value)} />
      </div>
      <div className="mb-3">
        <label className="block mb-1 font-medium">建议/信息内容</label>
        <textarea className="w-full border rounded px-3 py-2" rows={4} value={content} onChange={e => setContent(e.target.value)} />
      </div>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      {success && <div className="text-green-600 mb-2">提交成功！感谢您的反馈。</div>}
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">提交</button>
    </form>
  );
}
