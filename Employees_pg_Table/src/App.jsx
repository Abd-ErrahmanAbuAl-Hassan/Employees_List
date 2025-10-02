import { useState } from 'react'
import employees from './data'
import { Navbar } from './Components/Navbar'
import { Main } from './Components/Main'
import { Pagination } from './Components/Pagination'

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const rowsPerPage = 9;

  const filteredEmployees = employees.filter(emp =>
    Object.values(emp).some(val =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
  const start = (currentPage - 1) * rowsPerPage;
  const pageData = filteredEmployees.slice(start, start + rowsPerPage);

  return (
    <>
      <Navbar />
      <Main employees={pageData} search={search} setSearch={setSearch}/>
      <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage}/>
    </>
  )
}

export default App;
