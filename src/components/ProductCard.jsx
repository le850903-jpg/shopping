function ProductCard({ name, price, description, category, onSelect }) {
  return (
    <div
      className="card"
      onClick={() => onSelect(price)}
      style={{ cursor: "pointer" }}
    >
      <h2>{name}</h2>
      <p>
        <strong>Đơn giá:</strong> {price.toLocaleString("vi-VN")}đ
      </p>
      <p>
        <strong>Mô tả:</strong> {description}
      </p>
      <p>
        <strong>Loại sản phẩm:</strong> {category}
      </p>
      <p> 25-Lê Thị Ngọc Thảo </p>
    </div>
  );
}

export default ProductCard;
