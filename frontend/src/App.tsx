import { useEffect, useState } from "react";
import { fetchTransactions, type Transaction } from "./services/transactions";
import Logo from "./assets/logo.png";
import {
  FaArrowUp,
  FaArrowDown,
  FaWallet,
  FaList,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import CountUp from "react-countup";

function App() {

  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const [query, setQuery] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      await loadAllTransactions(query);
    })();
    setPage(1);
  }, [query]);

  useEffect(() => {
    const last = Math.max(1, Math.ceil(allTransactions.length / rowsPerPage));
    if (page > last) setPage(last);
  }, [rowsPerPage, allTransactions, page]);

  const loadAllTransactions = async (q: string) => {
    setLoading(true);
    try {
      const res: any = await fetchTransactions(1, q);
      const data: Transaction[] = res?.data ?? [];
      setAllTransactions(data);
      setPage(1);
    } catch (err) {
      console.error("Failed to fetch transactions", err);
      setAllTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await loadAllTransactions(query);
  };

  const renderCauseBadge = (cause: string) => {
    const base = "px-3 py-1 rounded-full text-xs font-semibold shadow-md inline-block";
    if (!darkMode) {
      // Light theme badges
      switch (cause?.toLowerCase?.()) {
        case "pay":
          return <span className={`${base} bg-purple-400 text-white`}>Pay</span>;
        case "allowance":
          return <span className={`${base} bg-green-400 text-white`}>Allowance</span>;
        case "top-up":
          return <span className={`${base} bg-yellow-400 text-white`}>Top-up</span>;
        default:
          return <span className={`${base} bg-gray-100 text-gray-800`}>{cause ?? "—"}</span>;
      }
    } else {
      // Dark theme badges
      switch (cause?.toLowerCase?.()) {
        case "pay":
          return <span className={`${base} bg-purple-700 text-white`}>Pay</span>;
        case "allowance":
          return <span className={`${base} bg-green-600 text-white`}>Allowance</span>;
        case "top-up":
          return <span className={`${base} bg-yellow-600 text-white`}>Top-up</span>;
        default:
          return <span className={`${base} bg-gray-700 text-gray-100`}>{cause ?? "—"}</span>;
      }
    }
  };

  const totalIncoming = allTransactions.reduce(
    (sum, tx) => sum + tx.amount * (!tx.is_outgoing_transfer ? 1 : 0),
    0
  );
  const totalOutgoing = allTransactions.reduce(
    (sum, tx) => sum + tx.amount * (tx.is_outgoing_transfer ? 1 : 0),
    0
  );

  const computedLastPage = Math.max(1, Math.ceil(allTransactions.length / rowsPerPage));
  const visibleTransactions = allTransactions.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const formatDate = (unixSeconds?: number) =>
    unixSeconds ? new Date(unixSeconds * 1000).toLocaleString() : "";

  const SidebarNav = () => (
    <nav className="flex flex-col mt-6 space-y-2 px-4 pb-6">
      {[
        { key: "overview", label: "Overview", icon: <FaWallet /> },
        { key: "transactions", label: "Transactions", icon: <FaList /> },
        
      ].map((item) => (
        <button
          key={item.key}
          onClick={() => {
            setActiveTab(item.key);
            setSidebarOpen(false);
          }}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
            activeTab === item.key
              ? darkMode
                ? "bg-gradient-to-r from-purple-700 to-indigo-700 shadow-lg text-white"
                : "bg-gradient-to-r from-purple-400 to-indigo-500 shadow-lg text-white"
              : darkMode
              ? "hover:bg-gray-800 text-gray-300"
              : "hover:bg-gray-100 text-gray-900"
          }`}
        >
          {item.icon} <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );

  const themeBg = darkMode ? "bg-gray-900 text-gray-200" : "bg-[#f5f5f5] text-gray-900";
  const mainBg = darkMode ? "bg-gray-800" : "bg-white";
  const tableHeadBg = darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-700";
  const tableRowHover = darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50";

  return (
    <div className={`flex min-h-screen ${themeBg}`}>
      {/* Desktop sidebar */}
      <aside className={`hidden md:flex md:w-64 md:flex-col ${mainBg} shadow border ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
        <div className={`flex items-center gap-3 px-6 py-6 border-b ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
          <img src={Logo} alt="Logo" className="h-10 w-10" />
          <h2 className={`text-xl font-bold tracking-wide ${darkMode ? "text-white" : "text-gray-900"}`}>YAYA Wallet</h2>
        </div>
        <SidebarNav />
      </aside>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 flex md:hidden transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className={`relative flex w-64 flex-col ${mainBg} shadow`}>
          <div className={`flex items-center justify-between px-6 py-6 border-b ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
            <div className="flex items-center gap-2">
              <img src={Logo} alt="Logo" className="h-10 w-10" />
              <span className={`font-bold text-lg ${darkMode ? "text-white" : "text-gray-900"}`}>YAYA Wallet</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className={darkMode ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-800"}>✕</button>
          </div>
          <SidebarNav />
        </div>
        <div className="flex-1 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)}></div>
      </div>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className={`flex h-16 items-center ${mainBg} shadow px-4 md:px-6`}>
          <button onClick={() => setSidebarOpen(true)} className={darkMode ? "md:hidden text-gray-400 hover:text-white mr-3" : "md:hidden text-gray-500 hover:text-gray-900 mr-3"}>☰</button>
          
          <div className="ml-auto flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"} transition`}
            >
              {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-gray-700" />}
            </button>
            {loading && <div className="text-sm">{darkMode ? "Loading..." : "Loading..."}</div>}
          </div>
        </header>

        <div className="p-6 flex-1">
          {/* Overview */}
         {activeTab === "overview" && (
    <>
      {/* Header */}
      <header className="mb-8">
        <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? "text-gray-200" : "text-purple-400"}`}>
          Wallet Overview
        </h1>
        <p className={`mt-2 text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          Overview of recent activity and balances.
        </p>
      </header>

      {/* Search Form */}
      <form className="w-full mb-8" onSubmit={handleSearch}>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="🔍 Search transactions..."
            className={`flex-1 border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 transition ${
              darkMode
                ? "bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-400 focus:ring-purple-500"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-purple-500"
            }`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-indigo-600 px-4 py-2 rounded-xl shadow text-white font-semibold hover:from-purple-600 hover:to-indigo-700 transition"
          >
            Search
          </button>
        </div>
      </form>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Incoming */}
        <div className={`rounded-2xl p-6 flex items-center justify-between border shadow-sm transition hover:scale-[1.02] ${
          darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
        }`}>
          <div>
            <span className={`text-sm font-medium ${darkMode ? "text-green-300" : "text-green-900"}`}>Incoming</span>
            <p className={`text-3xl font-bold mt-1 ${darkMode ? "text-green-100" : "text-green-900"}`}>
              <CountUp end={totalIncoming} separator="," duration={1.5} /> ETB
            </p>
          </div>
          <div className={`p-4 rounded-full ${darkMode ? "bg-green-900" : "bg-green-100"}`}>
            <FaArrowDown className={`${darkMode ? "text-green-300" : "text-green-700"} w-7 h-7`} />
          </div>
        </div>

        {/* Outgoing */}
        <div className={`rounded-2xl p-6 flex items-center justify-between border shadow-sm transition hover:scale-[1.02] ${
          darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-200"
        }`}>
          <div>
            <span className={`text-sm font-medium ${darkMode ? "text-red-300" : "text-gray-800"}`}>Outgoing</span>
            <p className={`text-3xl font-bold mt-1 ${darkMode ? "text-red-100" : "text-red-900"}`}>
              <CountUp end={totalOutgoing} separator="," duration={1.5} /> ETB
            </p>
          </div>
          <div className={`p-4 rounded-full ${darkMode ? "bg-red-900" : "bg-red-100"}`}>
            <FaArrowUp className={`${darkMode ? "text-red-300" : "text-red-900"} w-7 h-7`} />
          </div>
        </div>
      </div>
    </>
  )}

          {/* Transactions */}
          {activeTab === "transactions" && (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between mb-6">
                <form className="flex-1" onSubmit={handleSearch}>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="🔍 Search transactions..."
                      className={`flex-1 border p-3 rounded-xl shadow focus:outline-none focus:ring-2 ${
                        darkMode ? "bg-gray-700 border-gray-600 text-gray-200 focus:ring-purple-500" : "bg-white border-gray-300 text-gray-900 focus:ring-purple-500"
                      }`}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-purple-400 to-indigo-500 px-3 py-1 rounded-xl shadow hover:from-purple-500 hover:to-indigo-600 transition font-semibold text-white"
                    >
                      Search
                    </button>
                  </div>
                </form>

                <div className="flex items-center gap-3">
                  <label className="text-sm">Rows per page:</label>
                  <select
                    value={rowsPerPage}
                    onChange={(e) => {
                      setRowsPerPage(Number(e.target.value));
                      setPage(1);
                    }}
                    className={`rounded px-2 py-1 border ${
                      darkMode ? "bg-gray-700 border-gray-600 text-gray-200" : "bg-white border-gray-300 text-gray-900"
                    }`}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>

             {/* Table (responsive for all screens) */}
<div
  className={`overflow-x-auto rounded-2xl border shadow ${
    darkMode ? "bg-gray-800 border-gray-600" : "bg-white border-gray-200"
  }`}
>
  <table className="min-w-full divide-y divide-gray-200 text-sm">
    <thead className={tableHeadBg}>
      <tr>
        {["ID", "Sender", "Receiver", "Amount", "Currency", "Cause", "Created At"].map((header) => (
          <th
            key={header}
            className="px-4 py-3 text-left font-semibold tracking-wider whitespace-nowrap"
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {visibleTransactions.length === 0 && !loading ? (
        <tr>
          <td
            colSpan={7}
            className={`px-6 py-6 text-center ${
              darkMode ? "text-gray-300" : "text-gray-500"
            }`}
          >
            No transactions found.
          </td>
        </tr>
      ) : (
        visibleTransactions.map((tx) => (
          <tr
            key={tx.id}
            className={`transition ${tableRowHover} ${
              tx.is_outgoing_transfer
                ? darkMode
                  ? "text-red-400"
                  : "text-red-600"
                : darkMode
                ? "text-[#f1f0ee]"
                : "text-gray-900"
            }`}
          >
            <td className="px-4 py-3 font-mono flex items-center gap-2 whitespace-nowrap">
              {tx.id.slice(0, 8)}...
              {tx.is_outgoing_transfer ? (
                <FaArrowUp className="text-red-500" />
              ) : (
                <FaArrowDown className="text-green-500" />
              )}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">{tx.sender?.name ?? "—"}</td>
            <td className="px-4 py-3 whitespace-nowrap">{tx.receiver?.name ?? "—"}</td>
            <td className="px-4 py-3 font-semibold whitespace-nowrap">
              {tx.amount_with_currency ?? tx.amount}
            </td>
            <td className="px-4 py-3 whitespace-nowrap">{tx.currency ?? "—"}</td>
            <td className="px-4 py-3 whitespace-nowrap">{renderCauseBadge(tx.cause ?? "")}</td>
            <td className="px-4 py-3 whitespace-nowrap">{formatDate(tx.created_at_time)}</td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>


              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-3">
  <div className="text-sm text-gray-400">
    Showing <span className="font-medium">{visibleTransactions.length}</span> of{" "}
    <span className="font-medium">{allTransactions.length}</span> transactions
  </div>
  <div className="flex items-center gap-2">
    <button
      onClick={() => setPage(Math.max(1, page - 1))}
      disabled={page === 1}
      className="px-3 py-1 rounded-xl bg-gray-300 disabled:opacity-50 hover:bg-gray-400 transition 
                 text-gray-800 dark:text-gray-200"
    >
      Prev
    </button>
    <span className="px-2 py-1 rounded-xl border border-gray-300 text-gray-700 dark:text-gray-300">
      {page}
    </span>
    <button
      onClick={() => setPage(Math.min(computedLastPage, page + 1))}
      disabled={page === computedLastPage}
      className="px-3 py-1 rounded-xl bg-gray-300 disabled:opacity-50 hover:bg-gray-400 transition 
                 text-gray-800 dark:text-gray-200"
    >
      Next
    </button>
  </div>
</div>

            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
