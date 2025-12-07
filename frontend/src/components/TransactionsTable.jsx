import React from "react";

export default function TransactionsTable({ rows }) {
  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Region</th>
            <th>Product</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Total Amount</th>
            <th>Final Amount</th>
            <th>Payment</th>
            <th>Order Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              <td>{row["Date"]}</td>
              <td>{row["Customer Name"]}</td>
              <td>{row["Phone Number"]}</td>
              <td>{row["Customer Region"]}</td>
              <td>{row["Product Name"]}</td>
              <td>{row["Product Category"]}</td>
              <td>{row["Quantity"]}</td>
              <td>{row["Total Amount"]}</td>
              <td>{row["Final Amount"]}</td>
              <td>{row["Payment Method"]}</td>
              <td>{row["Order Status"]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
