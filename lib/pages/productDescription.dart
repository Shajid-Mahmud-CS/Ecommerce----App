import 'dart:async';

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';

import '../class_path/product_fetch.dart';
import '../widgets/color_style.dart';
import '../widgets/text_style.dart';

class ProductDescription extends StatefulWidget {
  final product_fetch product;
  ProductDescription({required this.product});

  @override
  State<ProductDescription> createState() => _ProductDescriptionState();
}

class _ProductDescriptionState extends State<ProductDescription> {
  String? selectedSize;
  String? selectedColor;
  late String productId;
  late String displayName;
  late String displayDes;
  late double displayPrice;
  late int displayAmount;
  late String userId;
  late List<String> displayImages;
  late List<String> displaySize;
  late List<String> displayColors;
  int quantity = 1;
  late PageController _pageController;
  int currentIndex = 0;
  Timer? _timer;
  bool heart = false;

  @override
  void initState() {
    super.initState();
    _loadLikeStatus();
    // Initial values
    displayName = widget.product.name;
    productId = widget.product.uid;
    displayPrice = widget.product.price;
    displayAmount = widget.product.n;
    displayImages = widget.product.img1;
    displaySize = widget.product.size;
    displayColors = widget.product.colors;
    displayDes = widget.product.des;

    _pageController = PageController(initialPage: currentIndex);
    _timer = Timer.periodic(Duration(seconds: 2), (Timer timer) {
      if (currentIndex < displayImages.length - 1) {
        currentIndex++;
      } else {
        currentIndex = 0;
        _pageController.jumpToPage(currentIndex);
      }

      _pageController.animateToPage(
        currentIndex,
        duration: Duration(milliseconds: 500),
        curve: Curves.easeIn,
      );
    });
  }

  void dispose() {
    _timer?.cancel();
    _pageController.dispose();
    super.dispose();
  }

  void updateDisplay(String color) {
    setState(() {
      selectedColor = color;
      displayName =
          widget.product.subproducts[color]?.name ?? widget.product.name;
      displayPrice =
          widget.product.subproducts[color]?.price ?? widget.product.price;
      displayImages =
          widget.product.subproducts[color]?.img2 ?? widget.product.img1;
      displaySize =
          widget.product.subproducts[color]?.size ?? widget.product.size;
      displayColors = widget.product.colors;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
        body: Container(
            child: Container(
      margin: EdgeInsets.only(left: 15, right: 15, top: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GestureDetector(
              onTap: () {
                Navigator.pop(context);
              },
              child: Icon(
                Icons.arrow_back_ios_outlined,
                size: 30,
              )),
          Container(
            height: 250,
            child: PageView.builder(
              controller: _pageController,
              itemCount: displayImages.length,
              itemBuilder: (context, index) {
                return Image.network(
                  width: MediaQuery.of(context).size.width,
                  displayImages[index],
                  fit: BoxFit.contain,
                );
              },
            ),
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    displayName,
                    style: TextStyles.large_text1,
                  ),
                  Text(
                    '\$${displayPrice.toStringAsFixed(2)}',
                    style: TextStyles.medium_text1,
                  ),
                  Text('${displayAmount} items available'),
                ],
              ),
              Padding(
                padding: EdgeInsets.only(right: 20),
                child: GestureDetector(
                    onTap: _toggleLike,
                    child: Image.asset('assets/images/love.png',
                        height: 25,
                        width: 25,
                        color: heart ? Colors.red : Colors.black)),
              ),
            ],
          ),
          SizedBox(height: 15),
          Text(
            'Available Color:',
            style: TextStyles.smalldes1,
          ),
          SizedBox(
            height: 10,
          ),
          Container(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: displayColors.map((colors) {
                        return GestureDetector(
                          onTap: () {
                            updateDisplay(colors);
                          },
                          child: Container(
                            margin: EdgeInsets.only(right: 15),
                            height: 30,
                            width: 30,
                            decoration: BoxDecoration(
                              color: Color(int.parse(colors)),
                              shape: BoxShape.rectangle,
                              borderRadius: BorderRadius.circular(4),
                              border: Border.all(color: Colors.black, width: 1),
                            ),
                          ),
                        );
                      }).toList(),
                    ),
                    Container(
                        child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        // Add Button
                        GestureDetector(
                          onTap: () {
                            setState(() {
                              if (displayAmount > quantity && quantity >= 1)
                                quantity++;
                            });
                          },
                          child: Container(
                            width: 30,
                            height: 30,
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(6),
                              border: Border.all(color: Colors.black),
                            ),
                            child: Icon(Icons.add, color: Colors.black),
                          ),
                        ),
                        SizedBox(width: 12),

                        // Quantity Text
                        Text(
                          quantity.toString(),
                          style: TextStyle(fontSize: 18),
                        ),

                        SizedBox(width: 12),

                        // Remove Button
                        GestureDetector(
                          onTap: () {
                            setState(() {
                              if (displayAmount >= quantity && quantity > 1)
                                quantity--;
                            });
                          },
                          child: Container(
                            width: 30,
                            height: 30,
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(6),
                              border: Border.all(color: Colors.black),
                            ),
                            child: Icon(Icons.remove, color: Colors.black),
                          ),
                        ),
                      ],
                    ))
                  ],
                ),
              ],
            ),
          ),
          SizedBox(
            height: 15,
          ),
          Text(
            'Description',
            style: TextStyles.smalldes1,
          ),
          SizedBox(
            height: 8,
          ),
          Text(
            displayDes,
            textAlign: TextAlign.justify,
            style: TextStyles.smalldes,
          ),
          SizedBox(height: 15),
          Container(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Available Sizes:', style: TextStyles.smalldes1),
                SizedBox(height: 8),
                Row(
                  children: displaySize.map((size) {
                    final isSelected = size == selectedSize;
                    return GestureDetector(
                        onTap: () {
                          setState(() {
                            selectedSize = size;
                          });
                        },
                        child: Container(
                          margin: EdgeInsets.only(right: 20),
                          padding:
                              EdgeInsets.symmetric(horizontal: 4, vertical: 4),
                          decoration: BoxDecoration(
                            color: isSelected ? Colors.black : Colors.white,
                            borderRadius: BorderRadius.circular(7),
                            border: Border.all(color: Colors.black, width: 1),
                          ),
                          child: Text(
                            size,
                            style: TextStyle(
                              fontSize: 15,
                              color: isSelected ? Colors.white : Colors.black,
                            ),
                          ),
                        ));
                  }).toList(),
                ),
              ],
            ),
          ),
          SizedBox(
            height: 20,
          ),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Container(
                width: 150,
                padding:
                    EdgeInsets.only(top: 10, bottom: 10, left: 14, right: 10),
                decoration: BoxDecoration(
                    color: Colors.black,
                    borderRadius: BorderRadius.circular(8)),
                child: GestureDetector(
                  onTap: OrderNow,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      Text(
                        'Shop Now',
                        style: TextStyles.small_text,
                        textAlign: TextAlign.center,
                      ),
                      Icon(
                        Icons.shopping_bag_sharp,
                        color: Colors.white,
                      )
                    ],
                  ),
                ),
              ),
              SizedBox(
                width: 10,
              ),
              Container(
                width: 150,
                padding:
                    EdgeInsets.only(top: 10, bottom: 10, left: 14, right: 10),
                decoration: BoxDecoration(
                    color: Colors.red, borderRadius: BorderRadius.circular(8)),
                child: GestureDetector(
                  onTap: Addtocart,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                    children: [
                      Text(
                        'Add to Cart',
                        style: TextStyles.small_text,
                        textAlign: TextAlign.center,
                      ),
                      Icon(
                        Icons.shopping_cart,
                        color: Colors.white,
                      )
                    ],
                  ),
                ),
              )
            ],
          )
        ],
      ),
    )));
  }

  void Addtocart() async {
    User? user = FirebaseAuth.instance.currentUser;
    if (user == null) {
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Required Login to Add the product to cart')));
      return;
    }
    try {
      final userDocRef =
      FirebaseFirestore.instance.collection('users').doc(user.uid);
      final cartRef = FirebaseFirestore.instance
          .collection('users')
          .doc(user.uid)
          .collection('cart');
      final docRef = await cartRef.add({
        'productName': displayName,
        'price': displayPrice,
        'productId': productId,
        'quantity': quantity,
        'selectedSize': selectedSize ?? '',
        'selectedColor': selectedColor ?? '',
        'image': displayImages.isNotEmpty ? displayImages[0] : '',
        'timestamp': FieldValue.serverTimestamp(),
      });
      await docRef.update({
        'documentId': docRef.id,
      });
      await userDocRef.update({
        'cart': FieldValue.increment(1),
      });
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Product added to cart')),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Failed to add to cart: $e')),
      );
    }
  }

  void OrderNow() async {
    User? user = FirebaseAuth.instance.currentUser;
    if (user == null) {
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Required Login to Order the product ')));
      return;
    }
    try {
      final userDocRef =
      FirebaseFirestore.instance.collection('users').doc(user.uid);
      final cartRef = FirebaseFirestore.instance
          .collection('users')
          .doc(user.uid)
          .collection('order');
      final docRef = await cartRef.add({
        'productName': displayName,
        'price': displayPrice,
        'quantity': quantity,
        'productId': productId,
        'selectedSize': selectedSize ?? '',
        'selectedColor': selectedColor ?? '',
        'image': displayImages.isNotEmpty ? displayImages[0] : '',
        'timestamp': FieldValue.serverTimestamp(),
      });
      await docRef.update({
        'documentId': docRef.id,
      });
      await userDocRef.update({
        'order': FieldValue.increment(1),
      });

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Order successfully placed')),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Failed to add to cart: $e')),
      );
    }
  }

  Future<void> _loadLikeStatus() async {
    User? user = FirebaseAuth.instance.currentUser;
    if (user == null) {
      return;
    }
    userId = user.uid;
    final userRef = FirebaseFirestore.instance.collection('users').doc(userId);
    try {
      DocumentSnapshot userDoc = await userRef.get();
      final data = userDoc.data() as Map<String, dynamic>? ?? {};

      if (!data.containsKey('liked_product')) {
        await userRef.update({'liked_product': []});
        setState(() {
          heart = false;
        });
      }
      List<dynamic> liked = data['liked_product'] ?? [];
      setState(() {
        heart = liked.contains(productId);
      });
    } catch (e) {
      print('Error loading like status: $e');
    }
  }

  Future<void> _toggleLike() async {
    User? user = FirebaseAuth.instance.currentUser;
    if (user == null) {
      return;
    }

    final userRef =
        FirebaseFirestore.instance.collection('users').doc(user.uid);

    setState(() => heart = !heart);

    try {
      DocumentSnapshot userDoc = await userRef.get();

      if (heart) {
        await userRef.update({
          'liked_product': FieldValue.arrayUnion([productId]),
          'noflike': FieldValue.increment(1),
        });
      } else {
        await userRef.update({
          'liked_product': FieldValue.arrayRemove([productId]),
          'noflike': FieldValue.increment(-1),
        });
      }
    } catch (e) {
      print('Error toggling like: $e');
    }
  }
}
