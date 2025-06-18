class Nike{
  final String image;
  final String news;
  final String id;


  Nike({
    required this.image,
    required this.id,
    required this.news,
  });

  factory Nike.fromMap(Map<String, dynamic> data) {
    return Nike(
      image: data['image'] ?? '',
      news: data['news'] ?? '',
      id: data['id'] ?? '',
    );
  }
}