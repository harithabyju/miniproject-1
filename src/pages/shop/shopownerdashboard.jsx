import { useState } from "react";
import ShopHome from "./shophome";
import ManageItems from "../manageitems";
import RentalTracking from "../rentaltracking";

function ShopOwnerDashboard() {
  const [page, setPage] = useState("home");

  return (
    <div className="dashboard">
      
      <div className="sidebar">
        <h2>Shop Panel</h2>

        <button onClick={() => setPage("home")}>Dashboard</button>
        <button onClick={() => setPage("items")}>Manage Items</button>
        <button onClick={() => setPage("tracking")}>Rental Tracking</button>
      </div>

      <div className="main">
        {page === "home" && <ShopHome />}
        {page === "items" && <ManageItems />}
        {page === "tracking" && <RentalTracking />}
      </div>

    </div>
  );
}

export default ShopOwnerDashboard;
