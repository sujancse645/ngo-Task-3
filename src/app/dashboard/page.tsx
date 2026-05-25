"use client";

import { motion } from "framer-motion";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend,
  PieChart, Pie, Cell,
  LineChart, Line
} from 'recharts';
import { ParticleBackground } from "@/components/ParticleBackground";
import { Users, Target, Activity, Heart } from "lucide-react";

const impactGrowth = [
  { name: '2019', reach: 4000 },
  { name: '2020', reach: 3000 },
  { name: '2021', reach: 12000 },
  { name: '2022', reach: 27800 },
  { name: '2023', reach: 48900 },
];

const programReach = [
  { name: 'SEVA', value: 400 },
  { name: 'BACHPAN', value: 300 },
  { name: 'JEEV', value: 300 },
  { name: 'UDAAN', value: 200 },
  { name: 'PRAKRITI', value: 500 },
  { name: 'VIKAS', value: 450 },
];

const donationData = [
  { name: 'Individual', value: 400 },
  { name: 'Corporate', value: 300 },
  { name: 'Grants', value: 300 },
];

const COLORS = ['#00D9FF', '#FFB84C', '#0B8F75', '#F43F5E', '#8B5CF6', '#10B981'];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-primary pt-32 pb-20 relative overflow-hidden">
      <ParticleBackground />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">Impact Dashboard</h1>
          <p className="text-gray-400 text-lg">Real-time statistics and growth analytics of our initiatives.</p>
        </motion.div>

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { title: "Total Reach", value: "85K+", icon: Users, color: "text-blue-400" },
            { title: "Active Projects", value: "6", icon: Target, color: "text-accent" },
            { title: "Volunteers", value: "1,250", icon: Heart, color: "text-pink-400" },
            { title: "Cities", value: "12", icon: Activity, color: "text-emerald-400" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex items-center justify-between"
            >
              <div>
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">{stat.title}</p>
                <h3 className="text-4xl font-bold font-poppins text-white">{stat.value}</h3>
              </div>
              <div className={`p-4 bg-white/5 rounded-2xl ${stat.color}`}>
                <stat.icon size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Area Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6 h-[400px]"
          >
            <h3 className="text-xl font-bold mb-6 text-white">Impact Growth (Yearly Reach)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={impactGrowth} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00D9FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#071120', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="reach" stroke="#00D9FF" fillOpacity={1} fill="url(#colorReach)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6 h-[400px]"
          >
            <h3 className="text-xl font-bold mb-6 text-white">Program Reach Distribution</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programReach}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#071120', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Bar dataKey="value" fill="#FFB84C" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-6 h-[400px]"
          >
            <h3 className="text-xl font-bold mb-6 text-white">Volunteer & Intern Growth</h3>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={impactGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip contentStyle={{ backgroundColor: '#071120', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="reach" stroke="#0B8F75" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} name="Volunteers" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="glass-card p-6 h-[400px]"
          >
            <h3 className="text-xl font-bold mb-6 text-white">Donation Sources</h3>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {donationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#071120', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
