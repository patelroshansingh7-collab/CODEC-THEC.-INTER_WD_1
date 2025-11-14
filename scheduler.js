import axios from 'axios';
import { useState } from 'react';

const Scheduler = () => {
  const [platform, setPlatform] = useState('twitter');
  const [content, setContent] = useState('');
  const [time, setTime] = useState('');

  const handleSchedule = async () => {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:5000/api/schedule', { platform, content, scheduledTime: time }, { headers: { Authorization: `Bearer ${token}` } });
  };

  return (
    <div>
      <select value={platform} onChange={e => setPlatform(e.target.value)}>
        <option value="twitter">Twitter</option>
        <option value="instagram">Instagram</option>
      </select>
      <textarea value={content} onChange={e => setContent(e.target.value)} />
      <input type="datetime-local" value={time} onChange={e => setTime(e.target.value)} />
      <button onClick={handleSchedule}>Schedule Post</button>
    </div>
  );
};