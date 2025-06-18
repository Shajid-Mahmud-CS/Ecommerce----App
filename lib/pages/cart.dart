import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import'package:flutter/material.dart';
import 'package:myfirstproject/pages/cartDescription.dart';
import 'package:myfirstproject/widgets/text_style.dart';

import '../class_path/cart_fetch.dart';
class Cart extends StatefulWidget {
  const Cart({super.key});

  @override
  State<Cart> createState() => _CartState();
}

class _CartState extends State<Cart> {
  List<CartItem> cart =[];
  bool isLoading = true;
  int? selectedIndex;

  @override
  void initState() {
    super.initState();
    _fetchProducts();
  }

  Future<void> _fetchProducts() async {
    try {
      final uid = FirebaseAuth.instance.currentUser?.uid;
      if (uid == null)
      {
        return ;
      }
      QuerySnapshot querySnapshot =
      await FirebaseFirestore.instance.collection('users').doc(uid).collection('cart').get();

      List<CartItem> fetchedProducts = [];
      for (var doc in querySnapshot.docs) {
        Map<String, dynamic> data = doc.data() as Map<String, dynamic>;
        fetchedProducts.add(CartItem.fromMap(data));
      }

      setState(() {
        cart = fetchedProducts;
        isLoading = false;
      });
    } catch (e) {
      print("Error fetching products: $e");
    }
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: isLoading
          ? const Center(child: CircularProgressIndicator())
          : cart.isEmpty
          ? const Center(child: Text('Empty List! Sorry'))
          : Padding(
        padding: const EdgeInsets.only(top: 20),
        child: Column(
          children: [
            Container(
              padding: EdgeInsets.only(bottom: 10),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.shopping_cart, color: Colors.black,),
                  SizedBox(
                    width: 5,
                  ),
                  Text(
                    "Cart Items",
                    style: TextStyle(
                      fontWeight: FontWeight.w500,
                      fontFamily: 'Poppins',
                      fontSize: 19
                    ),

                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView.builder(
                itemCount: cart.length,
                itemBuilder: (context, index) {
                  final item = cart[index];
                  final isSelected = selectedIndex == index;
                  return Container(
                      margin: const EdgeInsets.symmetric(
                          horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        border: Border.all(width: 1.0, color: Colors.black12),
                        borderRadius: BorderRadius.circular(8),
                        color: Colors.white,
                      ),
                      child: ListTile(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) =>
                                  CartDescription(item:item),
                            ),
                          );
                        },
                        onLongPress: () {
                          setState(() {
                            selectedIndex = isSelected ? null : index;
                          });
                        },
                        contentPadding: const EdgeInsets.all(10),
                        leading: Image.network(
                          item.image,
                          width: 80,
                          height: 80,
                          fit: BoxFit.contain,
                        ),
                        title: Text(
                          item.productName,
                          style: const TextStyle(
                            fontWeight: FontWeight.w500,
                            fontFamily: 'Poppins',
                            fontSize: 17,
                          ),
                        ),
                        subtitle: Text(
                          "Quantity: ${item.quantity} | Size: ${item.selectedSize} ",
                          style: TextStyle(
                            fontFamily: 'Poppins',
                            fontSize: 15,
                            fontWeight: FontWeight.w500
                          ),
                        ),
                        trailing: isSelected
                            ?IconButton(
                              icon: const Icon(Icons.delete, color: Colors.red),
                              onPressed: () => _deleteCartItem(item, index),
                            )
                            : Text(
                              "\$${item.price.toStringAsFixed(2)}",
                              style: const TextStyle(
                                fontSize: 17,
                                fontFamily: 'Poppins',
                                fontWeight: FontWeight.w800,
                              ),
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


  Future<void> _deleteCartItem(CartItem item, int index) async {
    final uid = FirebaseAuth.instance.currentUser?.uid;
    User? user = FirebaseAuth.instance.currentUser;

    if (uid == null) return;

    try {
      final userDocRef =
      FirebaseFirestore.instance.collection('users').doc(user?.uid);
      await FirebaseFirestore.instance
          .collection('users')
          .doc(uid)
          .collection('cart')
          .doc(item.documentId)
          .delete();

      setState(() {
        cart.removeAt(index);
        selectedIndex = null;
      });
      await userDocRef.update({
        'cart': FieldValue.increment(-1),
      });

      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('${item.productName} removed from cart')),
      );
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Error removing item: $e')),
      );
    }
  }


}
