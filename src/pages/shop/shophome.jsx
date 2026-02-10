import { useEffect, useState } from "react";
import api from "../api/api";

function ShopHome() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    fetchShops();
  }, []);

  const fetchShops = async () => {
    try {
      const res = await api.get("/shops");
      setShops(res.data);
    } catch (err) {
      console.error("Error fetching shops", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Shops</h2>

      {shops.map((shop) => (
        <div
          key={shop.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            margin: "12px 0",
            padding: "12px",
          }}
        >
          <h3>{shop.name}</h3>
          <p>{shop.description}</p>
          <p>{shop.location}</p>
        </div>
      ))}
    </div>
  );
}

export default ShopHome;
