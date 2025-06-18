import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:flutter/material.dart';

import '../class_path/nikeNews_fetch.dart';
import 'newsDescription.dart';
class News extends StatefulWidget {
  const News({super.key});

  @override
  State<News> createState() => _NewsState();
}

class _NewsState extends State<News> {
  List<Nike>news_nike=[];
  void initState() {
    super.initState();
    _fetchNews();
  }
  Future<void> _fetchNews() async {
    try {
      QuerySnapshot querySnapshot =
      await FirebaseFirestore.instance.collection('news').get();

      List<Nike> news = [];
      for (var doc in querySnapshot.docs) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        print("Fetched News Item: $data");
        news.add(Nike.fromMap(data));
      }

      setState(() {
        news_nike = news;
      });
    } catch (e) {
      print("Error fetching products: $e");
    }
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SingleChildScrollView(
        child: Column(
          children: [
            Container(
              padding: EdgeInsets.only(top: 10,bottom: 10,left: 20),
              color: Colors.black,
              child: Row(

                children: [
                  Icon(Icons.newspaper, color: Colors.white,),
                  SizedBox(
                    width: 10,
                  ),
                  Text(
                    'News',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 18,
                      fontFamily: 'Poppins'
                    ),
                  ),
                ],
              ),
            ),
            Container(
              child:  GridView.builder(
                padding: EdgeInsets.all(10),
                shrinkWrap: true,
                physics: NeverScrollableScrollPhysics(),
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 1, // Change to 2 for side-by-side
                  crossAxisSpacing: 10,
                  mainAxisSpacing: 10,
                  childAspectRatio:1.7,
                ),
                itemCount: news_nike.length,
                itemBuilder: (context, index) {
                  final item = news_nike[index];

                  return GestureDetector(
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (context) => NewsDescription(item: item),
                        ),
                      );
                    },
                    child: Card(
                      elevation: 4,
                      color: Color(0xFFECECEC),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          // Image
                          ClipRRect(
                            borderRadius: BorderRadius.vertical(top: Radius.circular(12)),
                            child: Image.network(
                              item.image,
                              height: 140,
                              width: double.infinity,
                              fit: BoxFit.cover,
                              errorBuilder: (context, error, stackTrace) => Container(
                                height: 140,
                                color: Colors.grey[300],
                                child: Icon(Icons.broken_image, size: 60),
                              ),
                            ),
                          ),
                          // Text content
                          Padding(
                            padding: const EdgeInsets.all(15),
                            child: Text(
                              textAlign: TextAlign.justify,
                              item.news,
                              maxLines: 2,
                              style: TextStyle(
                                fontWeight: FontWeight.w600,
                                fontSize: 14,
                              ),

                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
