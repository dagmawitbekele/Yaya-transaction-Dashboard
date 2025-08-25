import { useEffect, useState } from "react";
import { fetchTransactions, type Transaction } from "./services/transactions";
import Logo from "./assets/logo.svg"; 
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import CountUp from "react-countup";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [lastPage, setLastPage] = useState(1);

  useEffect(() => {
    loadTransactions(page, query);
  }, [page, query]);

  const loadTransactions = async (p: number, q: string) => {
    setLoading(true);
    try {
      const res = await fetchTransactions(p, q);
      setTransactions(res.data);
      setLastPage(res.lastPage || 1);
    } catch (err) {
      console.error("Failed to fetch transactions", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPage(1);
    loadTransactions(1, query);
  };

  const renderCauseBadge = (cause: string) => {
    switch (cause.toLowerCase()) {
      case "pay":
        return (
          <span className="bg-indigo-200 text-indigo-800 px-2 py-1 rounded-full text-xs font-semibold">
            Pay
          </span>
        );
      case "allowance":
        return (
          <span className="bg-green-200 text-green-800 px-2 py-1 rounded-full text-xs font-semibold">
            Allowance
          </span>
        );
      case "top-up":
        return (
          <span className="bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold">
            Top-up
          </span>
        );
      default:
        return (
          <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-xs font-semibold">
            {cause}
          </span>
        );
    }
  };

  const totalIncoming = transactions.reduce(
    (sum, tx) => sum + tx.amount * (!tx.is_outgoing_transfer ? 1 : 0),
    0
  );
  const totalOutgoing = transactions.reduce(
    (sum, tx) => sum + tx.amount * (tx.is_outgoing_transfer ? 1 : 0),
    0
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto bg-indigo-50 min-h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img src={Logo} alt="Logo" className="h-20 w-20" />
          <h1 className="text-3xl sm:text-4xl font-bold text-indigo-900">
            Transaction Dashboard
          </h1>
        </div>
      </header>

      {/* Summary Cards with icons */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
  <div className="bg-indigo-100 text-indigo-900 rounded-lg p-5 shadow flex items-center justify-between">
    <div className="flex flex-col">
      <span className="text-sm font-medium">Total Incoming</span>
      <span className="text-2xl sm:text-3xl font-bold mt-1">
        <CountUp end={totalIncoming} separator="," duration={1.5} /> ETB
      </span>
    </div>
    <div className="bg-green-200 text-green-700 p-3 rounded-full flex items-center justify-center">
      <FaArrowDown className="text-green-800 w-5 h-5" />
    </div>
  </div>

  <div className="bg-indigo-100 text-indigo-900 rounded-lg p-5 shadow flex items-center justify-between">
    <div className="flex flex-col">
      <span className="text-sm font-medium">Total Outgoing</span>
      <span className="text-2xl sm:text-3xl font-bold mt-1">
        <CountUp end={totalOutgoing} separator="," duration={1.5} /> ETB
      </span>
    </div>
    <div className="bg-red-200 text-red-700 p-3 rounded-full flex items-center justify-center">
      <FaArrowUp className="text-red-800 w-5 h-5" />
    </div>
  </div>
</div>


      {/* Search */}
      <form
        className="mb-6 flex flex-col sm:flex-row gap-3 sm:items-center"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search by sender, receiver, cause, or ID"
          className="border border-indigo-300 p-3 rounded-lg shadow-sm flex-1 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Search
        </button>
      </form>

      {/* Table for larger screens */}
      <div className="hidden md:block overflow-x-auto shadow-lg rounded-lg border border-indigo-200">
        <table className="min-w-full divide-y divide-indigo-200 bg-white">
          <thead className="bg-indigo-100">
            <tr>
              {["ID", "Sender", "Receiver", "Amount", "Currency", "Cause", "Created At"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-4 py-3 text-left text-xs sm:text-sm font-semibold text-indigo-900 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-indigo-200">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className={`transition hover:bg-indigo-50 ${
                  tx.is_outgoing_transfer ? "bg-red-50" : "bg-green-50"
                }`}
              >
                <td className="px-4 py-2 text-sm sm:text-base font-mono flex items-center gap-1">
                  {tx.id.slice(0, 8)}...
                  {tx.is_outgoing_transfer ? (
                    <FaArrowUp className="text-red-500" />
                  ) : (
                    <FaArrowDown className="text-green-500" />
                  )}
                </td>
                <td className="px-4 py-2 text-sm sm:text-base">{tx.sender.name}</td>
                <td className="px-4 py-2 text-sm sm:text-base">{tx.receiver.name}</td>
                <td className="px-4 py-2 text-sm sm:text-base font-medium">
                  {tx.amount_with_currency}
                </td>
                <td className="px-4 py-2 text-sm sm:text-base">{tx.currency}</td>
                <td className="px-4 py-2 text-sm sm:text-base">{renderCauseBadge(tx.cause)}</td>
                <td className="px-4 py-2 text-sm sm:text-base">
                  {new Date(tx.created_at_time * 1000).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card view for mobile */}
      <div className="md:hidden space-y-4">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className={`p-4 rounded-lg shadow transition ${
              tx.is_outgoing_transfer ? "bg-red-50" : "bg-green-50"
            }`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-sm">{tx.id.slice(0, 8)}...</span>
              {tx.is_outgoing_transfer ? (
                <FaArrowUp className="text-red-500" />
              ) : (
                <FaArrowDown className="text-green-500" />
              )}
            </div>
            <div className="mb-1">
              <span className="font-semibold">Sender:</span> {tx.sender.name}
            </div>
            <div className="mb-1">
              <span className="font-semibold">Receiver:</span> {tx.receiver.name}
            </div>
            <div className="mb-1">
              <span className="font-semibold">Amount:</span> {tx.amount_with_currency} ({tx.currency})
            </div>
            <div className="mb-1">
              <span className="font-semibold">Cause:</span> {renderCauseBadge(tx.cause)}
            </div>
            <div className="text-sm text-gray-700">
              {new Date(tx.created_at_time * 1000).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-3 sm:gap-0">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-5 py-2 bg-indigo-200 text-indigo-900 rounded-lg shadow-sm disabled:opacity-50 hover:bg-indigo-300 transition"
        >
          Previous
        </button>
        <span className="text-indigo-900 font-medium">
          Page {page} of {lastPage}
        </span>
        <button
          disabled={page >= lastPage}
          onClick={() => setPage((p) => p + 1)}
          className="px-5 py-2 bg-indigo-200 text-indigo-900 rounded-lg shadow-sm disabled:opacity-50 hover:bg-indigo-300 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
