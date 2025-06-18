import 'dart:async';

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/productDescription.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../class_path/nikeNews_fetch.dart';
import '../class_path/product_fetch.dart';
import '../widgets/color_style.dart';
import '../widgets/text_style.dart';

class Homepage extends StatefulWidget {
  const Homepage({super.key});

  @override
  State<Homepage> createState() => _HomepageState();
}

class _HomepageState extends State<Homepage> {
  String greeting = '';
  String name = '';
  String email = '';
  String mobile = '';
  String address = '';
  bool puma = false;
  bool adidas = false;
  bool nike = true;
  String x = 'nike';
  final PageController _pageController = PageController();
  int _currentPage = 0;
  Timer? _timer;

  List<String> allImageUrls = [];
  List<product_fetch> products = [];
  List<Nike>news_nike=[];

  @override
  void dispose() {
    _timer?.cancel();
    _pageController.dispose();
    super.dispose();
  }

  void initState() {
    super.initState();
    _fetchProducts(x);
    _fetchImageUrls();
    _startAutoPageSwitch();
    loadUserData();
    setGreeting();

  }

  Future<void> loadUserData() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      name = prefs.getString('name') ?? '';
      email = prefs.getString('email') ?? '';
      mobile = prefs.getString('mobile') ?? '';
      address = prefs.getString('address') ?? '';
    });
  }


  void setGreeting() {
    final hour = DateTime.now().hour;
    if (hour < 12) {
      greeting = 'Good Morning';
    } else if (hour < 17) {
      greeting = 'Good Afternoon';
    } else {
      greeting = 'Good Evening';
    }
    setState(() {}); // refresh UI with the updated greeting
  }

  void _startAutoPageSwitch() {
    _timer = Timer.periodic(Duration(seconds: 3), (timer) {
      if (_currentPage < allImageUrls.length - 1) {
        _currentPage++;
      } else {
        _currentPage = 0;
        _pageController
            .jumpToPage(_currentPage); // Reset to first page after the last
      }
      _pageController.animateToPage(
        _currentPage,
        duration: Duration(milliseconds: 100),
        curve: Curves.easeInOut,
      );
    });
  }

  //fetch only string
  Future<void> _fetchImageUrls() async {
    try {
      QuerySnapshot querySnapshot =
          await FirebaseFirestore.instance.collection('slideshow').get();
      List<String> imageUrls = [];
      for (var doc in querySnapshot.docs) {
        imageUrls.addAll(List<String>.from(doc['img']));
      }
      setState(() {
        allImageUrls = imageUrls;
      });
    } catch (e) {
      print("Error fetching images: $e");
    }
  }

  //fetch items
  Future<void> _fetchProducts(String brandKey) async {
    try {
      QuerySnapshot querySnapshot =
          await FirebaseFirestore.instance.collection(brandKey).get();

      List<product_fetch> fetchedProducts = [];
      for (var doc in querySnapshot.docs) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        fetchedProducts.add(product_fetch.fromFirestore(data));
      }

      setState(() {
        products = fetchedProducts;
      });
    } catch (e) {
      print("Error fetching products: $e");
    }
  }



    @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        child: Stack(children: [
          Container(
            width: MediaQuery.of(context).size.width,
            height: MediaQuery.of(context).size.height / 1.75,
            decoration: BoxDecoration(
                gradient: LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [
                  Color(0xFF00050E),
                  Color(0xFF000000),
                ])),
          ),
          Container(
            margin:
                EdgeInsets.only(top: MediaQuery.of(context).size.height / 2.25),
            height: MediaQuery.of(context).size.height / 1.25,
            decoration: BoxDecoration(
              color: AppColors.white_Color,
              borderRadius: BorderRadius.only(
                  topLeft: Radius.circular(20), topRight: Radius.circular(20)),
            ),
          ),
          SingleChildScrollView(
            scrollDirection: Axis.vertical,
            child: Container(
              margin: EdgeInsets.symmetric(horizontal: 10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SizedBox(height: 15),
                  Text(
                    greeting,
                    style: TextStyles.large_text,
                  ),
                  Text(
                    'Welcome Back ${name}',
                    style: TextStyles.small_text,
                  ),
                  SizedBox(height: 40),
                  Text(
                    'Top Brands',
                    style: TextStyles.medium_text,
                  ),
                  SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      GestureDetector(
                        onTap: () {
                          setState(() {
                            nike = true;
                            puma = false;
                            adidas = false;
                            String brandKey = 'nike';
                            _fetchProducts(brandKey);
                          });
                        },
                        child: Container(
                          padding: EdgeInsets.symmetric(horizontal: 10),
                          decoration: BoxDecoration(
                            color: nike
                                ? Color(0xFF040F63)
                                : AppColors.white_Color,
                            borderRadius: BorderRadius.circular(5),
                          ),
                          child: Row(
                            children: [
                              Image.asset(
                                'assets/images/nike.png',
                                height: 35,
                                width: 30,
                                fit: BoxFit.cover,
                                color: nike ? Colors.white : null,
                              ),
                              SizedBox(width: 5),
                              Text(
                                'Nike',
                                style: TextStyles.small_text1.copyWith(
                                  color: nike ? Colors.white : Colors.black,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                      GestureDetector(
                        onTap: () {
                          setState(() {
                            nike = false;
                            puma = false;
                            adidas = true;
                            String brandKey = 'adidas';
                            _fetchProducts(brandKey);
                          });
                        },
                        child: Container(
                          padding: EdgeInsets.symmetric(horizontal: 10),
                          decoration: BoxDecoration(
                            color: adidas
                                ? Color(0xFF040F63)
                                : AppColors.white_Color,
                            borderRadius: BorderRadius.circular(5),
                          ),
                          child: Row(
                            children: [
                              Image.asset(
                                'assets/images/adidas.png',
                                height: 35,
                                width: 40,
                                fit: BoxFit.cover,
                                color: adidas ? Colors.white : null,
                              ),
                              SizedBox(width: 5),
                              Text(
                                'Adidas',
                                style: TextStyles.small_text1.copyWith(
                                  color: adidas ? Colors.white : Colors.black,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                      GestureDetector(
                        onTap: () {
                          setState(() {
                            nike = false;
                            puma = true;
                            adidas = false;
                            String brandKey = 'puma';
                            _fetchProducts(brandKey);
                          });
                        },
                        child: Container(
                          padding: EdgeInsets.symmetric(horizontal: 10),
                          decoration: BoxDecoration(
                            color: puma
                                ? Color(0xFF040F63)
                                : AppColors.white_Color,
                            borderRadius: BorderRadius.circular(5),
                          ),
                          child: Row(
                            children: [
                              Image.asset(
                                'assets/images/puma.png',
                                height: 35,
                                width: 40,
                                fit: BoxFit.cover,
                                color: puma ? Colors.white : null,
                              ),
                              SizedBox(width: 5),
                              Text(
                                'Puma',
                                style: TextStyles.small_text1.copyWith(
                                  color: puma ? Colors.white : Colors.black,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ],
                  ),
                  SizedBox(
                    height: 30,
                  ),
                  allImageUrls.isEmpty
                      ? Center(child: CircularProgressIndicator())
                      : Container(
                          margin: EdgeInsets.only(right: 5, left: 5),
                          height: 220,
                          width: MediaQuery.of(context).size.width,
                          child: PageView.builder(
                            controller: _pageController,
                            itemCount: allImageUrls.length,
                            itemBuilder: (context, index) {
                              return Padding(
                                padding:
                                    const EdgeInsets.symmetric(horizontal: 5),
                                child: ClipRRect(
                                  borderRadius: BorderRadius.only(
                                    topLeft: Radius.circular(10),
                                    topRight: Radius.circular(10),
                                    bottomLeft: Radius.circular(10),
                                    bottomRight: Radius.circular(10),
                                  ),
                                  child: Image.network(
                                    width: 130,
                                    height: 220,
                                    allImageUrls[index],
                                    fit: BoxFit.cover,
                                  ),
                                ),
                              );
                            },
                            onPageChanged: (index) {
                              setState(() {
                                _currentPage = index;
                              });
                            },
                          ),
                        ),
                  SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: List.generate(
                      allImageUrls.length,
                      (index) => AnimatedContainer(
                        duration: Duration(milliseconds: 300),
                        margin: EdgeInsets.symmetric(horizontal: 4),
                        width: _currentPage == index ? 10 : 8,
                        height: 10,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: _currentPage == index
                              ? Colors.black
                              : Colors.grey,
                        ),
                      ),
                    ),
                  ),
                  SizedBox(
                    height: 10,
                  ),
                   GridView.builder(
                      padding: EdgeInsets.all(5),
                      shrinkWrap: true,
                      physics: NeverScrollableScrollPhysics(),
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                          crossAxisCount: 2, // 2 columns
                          crossAxisSpacing: 7,
                          mainAxisSpacing: 5,
                          childAspectRatio: .84),
                      itemCount: products.length,
                      itemBuilder: (context, index) {
                        final product = products[index];
                        return GestureDetector(
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (context) => ProductDescription(
                                    product: product), // pass product data
                              ),
                            );
                          },
                          child: Card(
                            elevation: 4,
                            color: Color(0xFFECECEC),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(10),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Image.network(
                                  product.img1[0],
                                  height: 120,
                                  width: double.infinity,
                                  fit: BoxFit.contain,
                                ),
                                Row(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [
                                    Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Padding(
                                          padding: const EdgeInsets.only(
                                              top: 25, left: 10),
                                          child: Text(
                                            product.name,
                                            style: TextStyles.medium_text1,
                                            overflow: TextOverflow.ellipsis,
                                            maxLines: 1,
                                          ),
                                        ),
                                        Padding(
                                          padding:
                                              const EdgeInsets.only(left: 10),
                                          child: Text(
                                            '\$${product.price}',
                                            style: TextStyles.bold_text,
                                          ),
                                        ),
                                      ],
                                    ),
                                    Padding(
                                      padding: const EdgeInsets.only(
                                          top: 20, right: 10),
                                      child: Image.asset(
                                          'assets/images/heart.png',
                                          width: 20,
                                          height: 20),
                                    )
                                  ],
                                )
                              ],
                            ),
                          ),
                        );
                      },
                    ),

                  SizedBox(
                    height: 20,
                  ),



                ],
              ),
            ),
          )
        ]),
      ),
    );
  }
}
