class product_fetch {
  final String name;
  final String uid;
  final int n;
  final String des;
  final double price;
  final List<String> img1;
  final List<String> size;
  final List<String> colors;
  final Map<String, SubProduct> subproducts;

  product_fetch({
    required this.name,
    required this.uid,
    required this.price,
    required this.des,
    required this.size,
    required this.n,
    required this.img1,
    required this.colors,
    required this.subproducts,
  });

  factory product_fetch.fromFirestore(Map<String, dynamic> data) {
    return product_fetch(
      name: data['name'] ?? '',
      uid:data['uid'] ?? '',
      n: data['n'] ?? '',
      des: data['des'] ?? '',
      price: (data['price'] is int) ? (data['price'] as int).toDouble() : data['price'] ?? 0.0,
      img1: List<String>.from(data['img1'] ?? []),
      colors: List<String>.from(data['colors'] ?? []),
      size: List<String>.from(data['size'] ?? []),
      subproducts: _getSubproducts(data['subproducts']),
    );
  }

  static Map<String, SubProduct> _getSubproducts(Map<String, dynamic>? subProductData) {
    if (subProductData == null) return {};
    return subProductData.map((key, value) => MapEntry(key, SubProduct.fromFirestore(value)));
  }
}

class SubProduct {
  final String name;
  final double price;
  final List<String> img2;
  final List<String> size;

  SubProduct({
    required this.name,
    required this.size,
    required this.price,
    required this.img2,
  });

  factory SubProduct.fromFirestore(Map<String, dynamic> data) {
    return SubProduct(
      name: data['name'] ?? '',
      price: (data['price'] is int) ? (data['price'] as int).toDouble() : data['price'] ?? 0.0,
      img2: List<String>.from(data['img2'] ?? []),
      size: List<String>.from(data['size'] ?? []),
    );
  }
}
