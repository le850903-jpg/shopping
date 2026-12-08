import { useState } from "react";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: 1,
    name: "Áo thun cotton basic",
    price: 150000,
    description: "Chất vải mềm mại, co giãn tốt, mặc thoáng mát.",
    category: "Thời trang nam/nữ",
  },
  {
    id: 2,
    name: "Chuột không dây silent",
    price: 290000,
    description:
      "Click êm ái, pin bền, kết nối ổn định cho học tập và làm việc.",
    category: "Phụ kiện công nghệ",
  },
  {
    id: 3,
    name: "Sổ tay bìa cứng A5",
    price: 75000,
    description: "Giấy dày chống lem mực, phù hợp ghi chép môn học.",
    category: "Văn phòng phẩm",
  },
  {
    id: 4,
    name: "Ly giữ nhiệt 450ml",
    price: 195000,
    description: "Giữ nhiệt tốt, nhỏ gọn dễ mang theo hàng ngày.",
    category: "Đồ gia dụng",
  },
];

function App() {
  const [total, setTotal] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);

  const handleSelectProduct = (price) => {
    setTotal((prevTotal) => prevTotal + price);
    setSelectedCount((prevCount) => prevCount + 1);
  };

  const handleReset = () => {
    setTotal(0);
    setSelectedCount(0);
  };

  return (
    <main>
      <h1>Danh sách Sản phẩm</h1>

      <button type="button">
        Tổng tiền ({selectedCount} lượt chọn): {total.toLocaleString("vi-VN")}đ
      </button>

      <button type="button" onClick={handleReset} style={{ marginLeft: "8px" }}>
        Đặt lại
      </button>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          description={product.description}
          category={product.category}
          onSelect={handleSelectProduct}
        />
      ))}
    </main>
  );
}

export default App;
