import React from 'react'

export default function Table({ data }) {
    
  return (
<table className="table table-striped table-bordered text-center align-middle">
  <thead className="table-light">
    <tr>
      <th>الاسم</th>
      <th>الوظيفة</th>
      <th>الادارة</th>
      <th>العمر</th>
      <th>تاريخ شغل الوظيفة</th>
      <th>الاساسي</th>
      <th>المتغير</th>
    </tr>
  </thead>
  <tbody>
    {data.length > 0 ? (
      data.map((row) => (
        <tr key={row.id}>
          <td>{row.name}</td>
          <td>{row.jop}</td>
          <td>{row.management}</td>
          <td>{row.age}</td>
          <td>{row.date}</td>
          <td>{row.basic}</td>
          <td>{row.variable}</td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan="7" className="text-center text-muted">
          لا يوجد نتائج
        </td>
      </tr>
    )}
  </tbody>
</table>

  )
}
