import React, { useState } from 'react';
import { BarChart, Package, DollarSign, Users, Plus } from 'lucide-react';

const SellerDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');

    const stats = [
        { title: 'Total Sales', value: '$12,450', icon: <DollarSign size={24} color="#2874f0" /> },
        { title: 'Total Orders', value: '156', icon: <Package size={24} color="#fb641b" /> },
        { title: 'Active Products', value: '45', icon: <BarChart size={24} color="#388e3c" /> },
        { title: 'Customers', value: '1,200+', icon: <Users size={24} color="#ff9f00" /> },
    ];

    const recentOrders = [
        { id: 'ORD-001', product: 'Wireless Headphones', date: '2025-11-28', status: 'Delivered', amount: '$45.00' },
        { id: 'ORD-002', product: 'Smart Watch', date: '2025-11-29', status: 'Processing', amount: '$120.00' },
        { id: 'ORD-003', product: 'Running Shoes', date: '2025-11-30', status: 'Shipped', amount: '$85.00' },
        { id: 'ORD-004', product: 'Leather Jacket', date: '2025-12-01', status: 'Pending', amount: '$250.00' },
    ];

    return (
        <div className="seller-dashboard container">
            <div className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Seller Hub</h3>
                </div>
                <ul className="sidebar-menu">
                    <li className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
                        <BarChart size={20} /> Overview
                    </li>
                    <li className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>
                        <Package size={20} /> Products
                    </li>
                    <li className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
                        <Users size={20} /> Orders
                    </li>
                    <li className={activeTab === 'payments' ? 'active' : ''} onClick={() => setActiveTab('payments')}>
                        <DollarSign size={20} /> Payments
                    </li>
                </ul>
            </div>

            <div className="dashboard-content">
                <div className="dashboard-header">
                    <h2>Welcome back, Seller!</h2>
                    <button className="btn-add-product">
                        <Plus size={18} /> Add New Product
                    </button>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-icon-wrapper">{stat.icon}</div>
                            <div className="stat-info">
                                <h4>{stat.value}</h4>
                                <p>{stat.title}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="recent-orders-section">
                    <h3>Recent Orders</h3>
                    <div className="table-container">
                        <table className="orders-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Product</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map((order) => (
                                    <tr key={order.id}>
                                        <td>{order.id}</td>
                                        <td>{order.product}</td>
                                        <td>{order.date}</td>
                                        <td>
                                            <span className={`status-badge ${order.status.toLowerCase()}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td>{order.amount}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerDashboard;
