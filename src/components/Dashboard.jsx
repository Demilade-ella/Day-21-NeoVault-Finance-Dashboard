import React, { useState } from 'react';
import { Plus, Wallet, ArrowUpCircle, Trash2, ArrowDownCircle } from 'lucide-react';
import { useLocalStorage } from '../helpers/useLocalStorage';
import ExpenseChart from './ExpenseChart';
import '../styles/Dashboard.css';

function Dashboard() {
    const [transactions, setTransactions] = useLocalStorage('vault-tx', []);
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');

    const addTransaction = (e) => {
        e.preventDefault();
        if(!desc || !amount) return;

        const newTx = {
            id: Date.now(),
            description: desc,
            amount: parseFloat(amount),
            type: parseFloat(amount) >= 0 ? 'income' : 'expense'
        };

        setTransactions([newTx, ...transactions]);
        setDesc('');
        setAmount('');
    };

    const balance = transactions
        .reduce((acc, txx) => acc + txx.amount, 0);

    const income = transactions
        .filter(tx => tx.amount > 0)
        .reduce((acc, tx) => acc + tx.amount, 0);
    
    const expenses = transactions
        .filter(tx => tx.amount < 0)
        .reduce((acc, tx) => acc + Math.abs(tx.amount), 0);

    const deleteTransaction = (id) => {
        const updatedTransactions = transactions.filter(tx => tx.id !== id);
        setTransactions(updatedTransactions);
    };

  return (
    <div className='container'>
        <div className='nm-card header'>
            <Wallet size={32} />
            <h1> NeoVault </h1>
            <h2 className={balance >= 0 ? 'pos' : 'neg'}> ₦{balance.toLocaleString()} </h2>
        </div>

        <div className='left-container'>
            <div className="nm-card summary-row">
                <div className="stat-box">
                    <ArrowUpCircle color="#4caf50" size={20} />
                    <div className="stat-info">
                        <span>Income</span>
                        <p className="pos">₦{income.toLocaleString()}</p>
                    </div>
                </div>
                
                <div className="stat-divider"></div>

                <div className="stat-box">
                    <ArrowDownCircle color="#f44336" size={20} />
                    <div className="stat-info">
                        <span>Expenses</span>
                        <p className="neg">₦{expenses.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <ExpenseChart transactions={transactions} />

            <form onSubmit={addTransaction} className='nm-card entry-form'>
                <input
                    className='nm-input'
                    placeholder='Description (e.g. Salary)'
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                />
                <input
                    type="number"
                    className='nm-input'
                    placeholder='Amount (- for expense)'
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <button type='submit' className='nm-btn'> <Plus /> </button>
            </form>
        </div>

        <div className='history'>
            {transactions.map(tx => (
                <div key={tx.id} className='nm-card tx-item'>
                    <div className='tx-lead'>
                        {tx.type === 'income' ? <ArrowUpCircle color='#4caf50' /> : <ArrowDownCircle color='#f44336' />}
                        <span> {tx.description} </span>
                    </div>

                    <div className='tx-end'>
                        <strong> {tx.amount < 0 ? '-' : ''}₦{Math.abs(tx.amount).toLocaleString()} </strong>
                        <button
                            className='nm-btn-sm'
                            onClick={() => deleteTransaction(tx.id)}
                            title='Delete Transaction'
                        >
                            <Trash2 size={14} color='#f44336' />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
}

export default Dashboard