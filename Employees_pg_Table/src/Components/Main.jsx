import React from "react";
import Table from "./Table";
import { FaHome, FaNewspaper, FaPhone, FaInfoCircle } from "react-icons/fa"
export function Main({ employees, search, setSearch }) {
  return (
    <main className="container ">
        <div className="navbar" >
            <ul className="navbar-nav nav-list">
                <li className="nav-item"><a className="nav-link active text-primary" href="#">الصفحة الرئيسية<FaHome/></a></li>
                <li className="nav-item"><a className="nav-link" href="#">الأخبار<FaNewspaper/></a></li>
                <li className="nav-item"><a className="nav-link" href="#">اتصل بنا<FaPhone/></a></li>
                <li className="nav-item"><a className="nav-link" href="#">من نحن<FaInfoCircle/></a></li>
            </ul>
       </div>

       <div className="actions d-flex justify-content-between align-items-center mb-3">
            <div className="btn-group">
            <button className="btn btn-outline-primary">نسخ</button>
            <button className="btn btn-outline-success">اكسيل</button>
            <button className="btn btn-outline-secondary">طباعة</button>
            <select className="form-select ms-2" style={{ width: "150px" }}>
                <option>إظهار الحقول</option>
            </select>
            </div>

            <div className="d-flex align-items-center">
            <label className="me-2">بحث:</label>
            <input
                type="text"
                className="form-control"
                style={{ width: "250px" }}
                placeholder="اكتب كلمة البحث..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            </div>
        </div>

      <div className="data">
        <Table data={employees} />
      </div>
    </main>
  );
}
