import React from "react";
import type{ Transaction } from "../services/transactions";

interface Props {
  transactions: Transaction[];
  currentUser: string;
}

const TransactionTable: React.FC<Props> = ({ transactions, currentUser }) => {
  return (
    <table className="min-w-full border border-gray-300">
      <thead className="bg-gray-100">
        <tr>
          <th className="py-2 px-4 border-b">ID</th>
          <th className="py-2 px-4 border-b">Sender</th>
          <th className="py-2 px-4 border-b">Receiver</th>
          <th className="py-2 px-4 border-b">Amount</th>
          <th className="py-2 px-4 border-b">Currency</th>
          <th className="py-2 px-4 border-b">Cause</th>
          <th className="py-2 px-4 border-b">Created At</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((tx) => {
          const isIncoming = tx.receiver.account === currentUser || tx.is_topup;
          const rowClass = isIncoming ? "bg-green-50" : "bg-red-50";
          const date = new Date(tx.created_at_time * 1000).toLocaleString();

          return (
            <tr key={tx.id} className={rowClass}>
              <td className="py-2 px-4 border-b">{tx.id}</td>
              <td className="py-2 px-4 border-b">{tx.sender.name}</td>
              <td className="py-2 px-4 border-b">{tx.receiver.name}</td>
              <td className="py-2 px-4 border-b">{tx.amount}</td>
              <td className="py-2 px-4 border-b">{tx.currency}</td>
              <td className="py-2 px-4 border-b">{tx.cause}</td>
              <td className="py-2 px-4 border-b">{date}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default TransactionTable;
