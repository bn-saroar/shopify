import React from 'react'
import './Admin.css'

const Admin = () => {
    return (
        <div>
            <div className="admin-container text-white min-h-screen overflow-x-hidden">

                <div className="flex h-screen">

                    {/* <!-- Sidebar --> */}
                    <aside id="sidebar"
                        className="fixed lg:static z-50 top-0 left-0 h-full w-72 glass p-6 transform -translate-x-full lg:translate-x-0 transition-transform duration-300">

                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-400 text-transparent bg-clip-text">
                                    NovaPanel
                                </h1>
                                <p className="text-sm text-slate-300 mt-1">Creative Dashboard</p>
                            </div>

                            <button id="closeSidebar" className="lg:hidden text-white text-2xl">✕</button>
                        </div>

                        <nav className="space-y-3">
                            <a href="#" className="sidebar-link active flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300">
                                <span>📊</span> Dashboard
                            </a>

                            <a href="#" className="sidebar-link flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 transition-all duration-300">
                                <span>📁</span> Projects
                            </a>

                            <a href="#" className="sidebar-link flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 transition-all duration-300">
                                <span>📈</span> Analytics
                            </a>

                            <a href="#" className="sidebar-link flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 transition-all duration-300">
                                <span>💬</span> Messages
                            </a>

                            <a href="#" className="sidebar-link flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/10 transition-all duration-300">
                                <span>⚙️</span> Settings
                            </a>
                        </nav>

                        <div className="mt-12 glass rounded-3xl p-5">
                            <h3 className="font-bold text-lg">Upgrade Pro</h3>
                            <p className="text-sm text-slate-300 mt-2">
                                Unlock premium analytics and advanced features.
                            </p>
                            <button className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-purple-500 py-3 rounded-xl font-semibold hover:opacity-90 transition-all">
                                Upgrade
                            </button>
                        </div>
                    </aside>

                    {/* <!-- Main Content --> */}
                    <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10">

                        {/* <!-- Topbar --> */}
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <button id="openSidebar"
                                    className="lg:hidden bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-all">
                                    ☰
                                </button>

                                <div>
                                    <h2 className="text-3xl font-bold">Dashboard</h2>
                                    <p className="text-slate-400 mt-1">Welcome back, Admin 👋</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <input type="text" placeholder="Search..."
                                    className="hidden md:block px-4 py-3 rounded-2xl bg-white/10 border border-white/10 outline-none focus:ring-2 focus:ring-indigo-500" />

                                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-lg shadow-lg">
                                        A
                                    </div>
                            </div>
                        </div>

                        {/* <!-- Stats --> */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                            <div className="glass rounded-3xl p-6 card-hover">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-slate-300">Revenue</p>
                                        <h3 className="text-3xl font-bold mt-2">$48.2K</h3>
                                    </div>
                                    <div className="text-4xl">💰</div>
                                </div>
                                <p className="text-green-400 mt-4 text-sm">+12.5% this month</p>
                            </div>

                            <div className="glass rounded-3xl p-6 card-hover">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-slate-300">Users</p>
                                        <h3 className="text-3xl font-bold mt-2">8,942</h3>
                                    </div>
                                    <div className="text-4xl">👥</div>
                                </div>
                                <p className="text-green-400 mt-4 text-sm">+8.2% this week</p>
                            </div>

                            <div className="glass rounded-3xl p-6 card-hover">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-slate-300">Projects</p>
                                        <h3 className="text-3xl font-bold mt-2">126</h3>
                                    </div>
                                    <div className="text-4xl">🚀</div>
                                </div>
                                <p className="text-yellow-400 mt-4 text-sm">5 pending review</p>
                            </div>

                            <div className="glass rounded-3xl p-6 card-hover">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-slate-300">Tasks</p>
                                        <h3 className="text-3xl font-bold mt-2">38</h3>
                                    </div>
                                    <div className="text-4xl">✅</div>
                                </div>
                                <p className="text-red-400 mt-4 text-sm">3 overdue tasks</p>
                            </div>
                        </div>

                        {/* <!-- Charts and Activity --> */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

                            {/* <!-- Analytics --> */}
                            <div className="xl:col-span-2 glass rounded-3xl p-6">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h3 className="text-2xl font-bold">Analytics</h3>
                                        <p className="text-slate-400 mt-1">Weekly performance overview</p>
                                    </div>

                                    <button className="bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-xl hover:bg-indigo-500/30 transition-all">
                                        Download
                                    </button>
                                </div>

                                <div className="h-72 flex items-end justify-between gap-3">
                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-32"></div>
                                        <span className="text-sm text-slate-400">Mon</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-44"></div>
                                        <span className="text-sm text-slate-400">Tue</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-24"></div>
                                        <span className="text-sm text-slate-400">Wed</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-56"></div>
                                        <span className="text-sm text-slate-400">Thu</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-48"></div>
                                        <span className="text-sm text-slate-400">Fri</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-64"></div>
                                        <span className="text-sm text-slate-400">Sat</span>
                                    </div>

                                    <div className="flex flex-col items-center gap-2 w-full">
                                        <div className="chart-bar w-full rounded-t-2xl bg-gradient-to-t from-indigo-500 to-pink-500 h-40"></div>
                                        <span className="text-sm text-slate-400">Sun</span>
                                    </div>
                                </div>
                            </div>

                            {/* <!-- Activity --> */}
                            <div className="glass rounded-3xl p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold">Recent Activity</h3>
                                        <p className="text-slate-400 text-sm mt-1">Latest updates</p>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                                            📦
                                        </div>
                                        <div>
                                            <p className="font-medium">New order received</p>
                                            <span className="text-sm text-slate-400">2 minutes ago</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center">
                                            💬
                                        </div>
                                        <div>
                                            <p className="font-medium">New support message</p>
                                            <span className="text-sm text-slate-400">15 minutes ago</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                                            ✅
                                        </div>
                                        <div>
                                            <p className="font-medium">Project completed</p>
                                            <span className="text-sm text-slate-400">1 hour ago</span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center">
                                            ⚡
                                        </div>
                                        <div>
                                            <p className="font-medium">Server optimized</p>
                                            <span className="text-sm text-slate-400">3 hours ago</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Table --> */}
                        <div className="glass rounded-3xl p-6 mt-8 overflow-x-auto">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h3 className="text-2xl font-bold">Team Members</h3>
                                    <p className="text-slate-400 text-sm mt-1">Manage your creative team</p>
                                </div>

                                <button className="bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition-all">
                                    + Add Member
                                </button>
                            </div>

                            <table className="w-full min-w-[700px]">
                                <thead>
                                    <tr className="text-left border-b border-white/10 text-slate-400">
                                        <th className="pb-4">Name</th>
                                        <th className="pb-4">Role</th>
                                        <th className="pb-4">Status</th>
                                        <th className="pb-4">Projects</th>
                                        <th className="pb-4">Performance</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-white/5">
                                    <tr>
                                        <td className="py-5 font-medium">Sophia Carter</td>
                                        <td className="py-5">UI Designer</td>
                                        <td className="py-5">
                                            <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                                                Active
                                            </span>
                                        </td>
                                        <td className="py-5">14</td>
                                        <td className="py-5">92%</td>
                                    </tr>

                                    <tr>
                                        <td className="py-5 font-medium">James Wilson</td>
                                        <td className="py-5">Developer</td>
                                        <td className="py-5">
                                            <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                                                Busy
                                            </span>
                                        </td>
                                        <td className="py-5">9</td>
                                        <td className="py-5">88%</td>
                                    </tr>

                                    <tr>
                                        <td className="py-5 font-medium">Emma Davis</td>
                                        <td className="py-5">Marketing</td>
                                        <td className="py-5">
                                            <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
                                                Online
                                            </span>
                                        </td>
                                        <td className="py-5">11</td>
                                        <td className="py-5">95%</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </main>
                </div>

            </div>
        </div>
    )
}

export default Admin

