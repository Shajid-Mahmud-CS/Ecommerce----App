class CartItem{
 final String image;
 final String productName;
 final String productId;
 final String selectedColor;
 final String selectedSize;
 final int quantity;
 final double price;
 final String documentId;

 CartItem({
   required this.productId,
   required this.productName,
   required this.price,
   required this.quantity,
   required this.image,
   required this.selectedColor,
   required this.selectedSize,
   required this.documentId,
 });

 factory CartItem.fromMap(Map<String, dynamic> data) {
   return CartItem(
     productId: data['productId'] ?? '',
     productName: data['productName'] ?? '',
     price: (data['price'] ?? 0).toDouble(),
     quantity: data['quantity'] ?? 1,
     image: data['image'] ?? '',
     selectedColor: data['selectedColor'] ?? '',
     selectedSize: data['selectedSize'] ?? '',
     documentId: data['documentId'] ?? '',
   );
 }
}