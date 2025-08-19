import { useState } from "react";
const PageDirect = ({items})=> {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPage = 10;
    const indexofLastItem = currentPage * itemsPage;
    const indexofFirstItem = indexofLastItem - itemsPage;
    const totalPage = Math.ceil(items.length / itemsPage);
    const currentItems = items.slice(indexofFirstItem, indexofLastItem);
    const handleNextPage = (() => {
        if (totalPage > currentPage)
        {
             setCurrentPage(currentPage + 1);
        }
    });
    const heandlePrePage = ( () => {
        if (currentPage > 1)
        {
            setCurrentPage(currentPage - 1);
        }
    });
    return (
        <div className="">
            <h1>Employee Details</h1>
            <table className="">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {currentItems.length > 0 ? (
                        currentItems.map((val, index) => (
                            <tr key={index}>
                                <td>{val.id}</td>
                                <td>{val.name}</td>
                                <td>{val.email}</td>
                                <td>{val.role}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td>No data available</td>
                        </tr>
                    )
                    }
                </tbody>
                <div>
                    <button onClick={handleNextPage}>Next</button>
                    <button>{currentPage}</button>
                    <button onClick={heandlePrePage}>Previous</button>
                </div>
            </table>
        </div>
    )
}
export default PageDirect;