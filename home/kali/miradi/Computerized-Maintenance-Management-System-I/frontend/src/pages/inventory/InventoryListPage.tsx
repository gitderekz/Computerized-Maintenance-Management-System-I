    { key: 'quantity', label: 'Qty', render: (v: any, row: any) => {
      const qty = parseFloat(v || 0);
      const minStock = parseFloat(row.minimumStock || 0);
      const isLow = qty <= minStock;
      return <span className={isLow ? 'text-red-600 font-medium' : ''}>{qty}</span>;
    }},
