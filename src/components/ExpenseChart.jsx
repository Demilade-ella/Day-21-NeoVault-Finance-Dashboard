import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#6d5dfc', '#4caf50', '#f44336', '#ff9800', '#00bcd4'];

function ExpenseChart({ transactions }) {
    const chartData = transactions.reduce((acc, tx) => {
        if (tx.amount < 0) {
            const absAmount = Math.abs(tx.amount);
            const existing = acc.find(item => item.name === tx.description);
            if (existing) {
                existing.value += absAmount;
            } else {
                acc.push({ name: tx.description, value: absAmount });
            }
        }
        return acc;
    }, []);

    if (chartData.length === 0) {
        return (
            <div className='nm-card chart-container empty-chart'>
                <p> No expenses to display yet. </p>
            </div>
        );
    }

  return (
    <div className='nm-card chart-container'>
        <h3> Expense Breakdown </h3>
        <ResponsiveContainer width='100%' height={200}>
            <PieChart>
                <Pie
                    data={chartData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey='value'
                    stroke='none'
                >
                    {chartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    itemStyle={{ color: '#44475a' }}
                    contentStyle={{
                        backgroundColor: '#e0e5ec',
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '5px 5px 10px #b8b9be, -5px -5px 10px #ffffff',
                        color: '#44475a'
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
}

export default ExpenseChart;