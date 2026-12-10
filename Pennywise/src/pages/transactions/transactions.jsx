
import 'react-calendar/dist/Calendar.css';
import { useState } from 'react';
import { useTransactions } from '../../context/transactionContext';

function Transactions() {
  const { transactions,  removeTransaction, updateTransaction } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState(null);

  const [editForm, setEditForm] = useState({
    desc: '',
    amount: '',
    category: '',
    type: ''
  });

function handleEdit(item) {
  setEditingTransaction(item);

  setEditForm({
    desc: item.desc,
    amount: item.amount,
    category: item.category,
    type: item.type
  });
}

function handleEditChange(e) {
  const { name, value } = e.target;

  setEditForm((prev) => ({
    ...prev,
    [name]: value
  }));
}

function handleUpdate(e) {
  e.preventDefault();

  if (!editForm.desc.trim() || !editForm.amount ||
      Number(editForm.amount) <= 0 || !editForm.category) {
    return;
  }

  updateTransaction({
    ...editingTransaction,
    desc: editForm.desc,
    amount: Number(editForm.amount),
    category: editForm.category,
    type: editForm.type
  });

  setEditingTransaction(null);
}

function cancelEdit() {
  setEditingTransaction(null);
}


  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );

  

  // Search and filter transactions
  const filteredTrans = (transactions || []).filter((item) => {

    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      `${item.desc ?? ''} ${item.category ?? ''}`
        .toLowerCase()
        .includes(searchTerm);

    const matchesType =
      selectedType === "all" ||
      String(item.type).toLowerCase() === selectedType;

    const matchesCategory =
      selectedCategory === "all" ||
      item.category === selectedCategory;

    const matchesMonth =
      selectedMonth === "" ||
      String(item.date ?? '').slice(0, 7) === selectedMonth;

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesMonth
    );
  });

  // Delete transaction
  function confirmDelete(item) {
    if (window.confirm(`Are you sure you want to delete "${item.desc}"?`)) {
      removeTransaction(item);
    }
  }

  // Edit transaction
  function handleEdit(item) {
    console.log("Edit transaction:", item);

    
  }

  return (
    <div className="w-full min-h-full bg-gray-100 px-7 py-9">

      <div>

        {/* Page heading */}
        <div className="flex justify-between items-end flex-wrap gap-5">

          <div className="leading-10">
            <h5 className="font-medium text-sm text-green-900">
              EVERY NAIRA, ACCOUNTED FOR
            </h5>

            <h2 className="text-4xl font-medium text-green-950">
              Transactions
            </h2>

            <p className="text-sm text-gray-600">
              Review the money you received and spent
            </p>
          </div>

          {/* Month filter */}
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-600">
              Month
            </label>

            <input
              className="h-10 px-3 bg-white rounded-lg border border-gray-200 outline-green-900"
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            />
          </div>

        </div>

        {/* Search and filters */}
        <div className="bg-white my-5 rounded-xl px-4 py-4 flex flex-wrap gap-4 items-center">

          {/* Search */}
          <input
            className="flex-1 min-w-[200px] text-sm rounded-lg px-3 py-3 bg-gray-100 outline-none focus:ring-2 focus:ring-green-800"
            type="text"
            placeholder="Search description or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Type filter */}
          <select
            className="bg-gray-100 px-3 py-3 rounded-lg text-sm outline-none w-full sm:w-48"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="expense">Expenses</option>
            <option value="income">Income</option>
          </select>

          {/* Category filter */}
          <select
            className="bg-gray-100 px-3 py-3 rounded-lg text-sm outline-none w-full sm:w-48"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="Airtime & Data">Airtime & Data</option>
            <option value="Allowance">Allowance</option>
            <option value="Transport">Transport</option>
            <option value="Food">Food</option>
            <option value="Personal Care">Personal Care</option>
            <option value="Printing">Printing</option>
            <option value="School Supplies">School Supplies</option>
          </select>

        </div>

        {/* Transaction table */}
        <div className="bg-white rounded-xl px-6 py-6 shadow-sm">

          <div className="mb-5">
            <h3 className="font-semibold text-lg text-green-950">
              Money activity
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {filteredTrans.length} transactions found
            </p>
          </div>

          {filteredTrans.length === 0 ? (

            <div className="py-10 text-center text-sm text-gray-500">
              {transactions.length === 0
                ? 'No transactions saved yet.'
                : 'No transactions match your filters. Try another month or add a transaction'}
            </div>

          ) : (

            <div className="w-full overflow-x-auto">

              <table className="w-full min-w-[750px] text-left border-collapse">

                {/* Table headings */}
                <thead>
                  <tr className="bg-gray-50 border-y border-gray-100">

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Description
                    </th>

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Category
                    </th>

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Date
                    </th>

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Type
                    </th>

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Amount
                    </th>

                    <th className="px-5 py-4 text-sm font-semibold text-gray-500">
                      Actions
                    </th>

                  </tr>
                </thead>

                {/* Table body */}
                <tbody className="divide-y divide-gray-100">

                  {filteredTrans.map((item, index) => (

                    <tr
                      key={`${item.id ?? item.date}-${index}`}
                      className="hover:bg-gray-50 transition-colors"
                    >

                      <td className="px-5 py-5 text-sm font-medium text-green-950">
                        {item.desc}
                      </td>

                      <td className="px-5 py-5 text-sm text-gray-600">
                        {item.category}
                      </td>

                      <td className='px-5 py-5 text-sm font-medium'>
                        {item.date}
                      </td>

                      <td className="px-5 py-5">
                        <span className={`text-sm font-medium ${
                          item.type === 'expense'
                            ? 'text-amber-700'
                            : 'text-green-700'
                        }`}>
                          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-sm font-semibold text-green-950">
                        {item.type === 'expense' ? '−' : '+'}
                        {' '}₦{Number(item.amount).toLocaleString('en-NG')}
                      </td>

                      {/* Edit and Delete */}
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-4">

                          <button
                            type="button"
                            onClick={() => handleEdit(item)}
                            className="text-sm font-medium text-green-800 hover:text-green-950"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => confirmDelete(item)}
                            className="text-sm font-medium text-amber-700 hover:text-amber-900"
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

  {editingTransaction && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

    <form
      onSubmit={handleUpdate}
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
    >

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-green-950">
          Edit Transaction
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Update your transaction details.
        </p>
      </div>

      <div className="flex flex-col gap-4">

        {/* Description */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>

          <input
            type="text"
            name="desc"
            value={editForm.desc}
            onChange={handleEditChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-800"
            required
          />
        </div>

        {/* Amount */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Amount (₦)
          </label>

          <input
            type="number"
            name="amount"
            value={editForm.amount}
            onChange={handleEditChange}
            min="1"
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-800"
            required
          />
        </div>

        {/* Type */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Transaction Type
          </label>

          <select
            name="type"
            value={editForm.type}
            onChange={handleEditChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-800"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Category
          </label>

          <select
            name="category"
            value={editForm.category}
            onChange={handleEditChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-800"
            required
          >
            <option value="">Select category</option>
            <option value="Airtime & Data">Airtime & Data</option>
            <option value="Allowance">Allowance</option>
            <option value="Transport">Transport</option>
            <option value="Food">Food</option>
            <option value="Personal Care">Personal Care</option>
            <option value="Printing">Printing</option>
            <option value="School Supplies">School Supplies</option>
          </select>
        </div>

      </div>

      {/* Buttons */}
      <div className="mt-7 flex justify-end gap-3">

        <button
          type="button"
          onClick={cancelEdit}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-green-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-950"
        >
          Save Changes
        </button>

      </div>

    </form>

  </div>
  )}

    </div>
  );
}

export default Transactions;
