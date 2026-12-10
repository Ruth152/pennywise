
import { useTransactions } from '../../context/transactionContext';

function SearchTransactions({ item, onEdit }) {
  const { removeTransaction } = useTransactions();

  function confirmDelete() {
    if (window.confirm(`Are you sure you want to delete "${item.desc}"?`)) {
      removeTransaction(item);
    }
  }

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">

      {/* Description */}
      <td className="px-5 py-5 text-sm font-medium text-green-950">
        {item.desc}
      </td>

      {/* Category */}
      <td className="px-5 py-5 text-sm text-gray-600">
        {item.category}
      </td>

      {/* Type */}
      <td className="px-5 py-5">
        <span className={`text-sm font-medium ${
          item.type === 'expense'
            ? 'text-amber-700'
            : 'text-green-700'
        }`}>
          {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
        </span>
      </td>

      {/* Amount */}
      <td className="px-5 py-5 text-sm font-semibold text-green-950">
        {item.type === 'expense' ? '−' : '+'}
        {' '}₦{Number(item.amount).toLocaleString('en-NG')}
      </td>

      {/* Actions */}
      <td className="px-5 py-5">
        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={() => onEdit(item)}
            className="text-sm font-medium text-green-800 hover:text-green-950"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={confirmDelete}
            className="text-sm font-medium text-amber-700 hover:text-amber-900"
          >
            Delete
          </button>

        </div>
      </td>

    </tr>
  );
}

export default SearchTransactions;
