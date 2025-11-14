import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import Chart from 'chart.js/auto'; // Required for Chart.js

const Dashboard = () => {
  const [metrics, setMetrics] = useState({ twitter: {}, instagram: {} });

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/metrics', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setMetrics(res.data));
  }, []);

  const chartData = {
    labels: ['Followers', 'Likes', 'Comments'],
    datasets: [
      { label: 'Twitter', data: [metrics.twitter.followers, metrics.twitter.likes, metrics.twitter.comments], backgroundColor: 'blue' },
      { label: 'Instagram', data: [metrics.instagram.followers, metrics.instagram.likes, metrics.instagram.comments], backgroundColor: 'pink' }
    ]
  };

  return <Bar data={chartData} />;
};