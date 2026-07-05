import { useEffect, useState } from "react";
import API from "../services/api";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalLikes: 0,
    totalComments: 0,
    totalViews: 0,
    monthlyPosts: {},
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/blogs/dashboard/stats");
      setStats({
        totalPosts: res.data.totalPosts || 0,
        totalLikes: res.data.totalLikes || 0,
        totalComments: res.data.totalComments || 0,
        totalViews: res.data.totalViews || 0,
        monthlyPosts: res.data.monthlyPosts || {},
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary"></div>
        <h4 className="mt-3">Loading Dashboard...</h4>
      </div>
    );
  }

  const months = Object.keys(stats.monthlyPosts || {});
  const posts = Object.values(stats.monthlyPosts || {});

  const barData = {
    labels: months,
    datasets: [
      {
        label: "Posts",
        data: posts,
        backgroundColor: "rgba(54,162,235,0.7)",
      },
    ],
  };

  const lineData = {
    labels: months,
    datasets: [
      {
        label: "Posts",
        data: posts,
        borderColor: "#36A2EB",
        backgroundColor: "rgba(54,162,235,0.3)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const pieData = {
    labels: ["Likes", "Comments", "Views"],
    datasets: [
      {
        data: [
          stats.totalLikes,
          stats.totalComments,
          stats.totalViews,
        ],
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
        ],
      },
    ],
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-5">
        📊 Dashboard Analytics
      </h2>

      <div className="row">

        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h2>{stats.totalPosts}</h2>
            <p>Total Blogs</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h2>{stats.totalLikes}</h2>
            <p>Total Likes</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h2>{stats.totalComments}</h2>
            <p>Total Comments</p>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card shadow text-center p-4">
            <h2>{stats.totalViews}</h2>
            <p>Total Views</p>
          </div>
        </div>

      </div>

      {months.length > 0 ? (
        <>
          <div className="row mt-4">

            <div className="col-lg-6 mb-4">
              <div className="card shadow p-3">
                <h4 className="text-center mb-3">
                  📈 Monthly Posts
                </h4>
                <Bar data={barData} />
              </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="card shadow p-3">
                <h4 className="text-center mb-3">
                  📉 Growth
                </h4>
                <Line data={lineData} />
              </div>
            </div>

          </div>

          <div className="row">

            <div className="col-lg-6 mx-auto">
              <div className="card shadow p-3">
                <h4 className="text-center mb-3">
                  🥧 Engagement
                </h4>
                <Pie data={pieData} />
              </div>
            </div>

          </div>
        </>
      ) : (
        <div className="alert alert-info text-center">
          No analytics available yet.
          <br />
          Create some blogs to see charts.
        </div>
      )}

    </div>
  );
}

export default Dashboard;