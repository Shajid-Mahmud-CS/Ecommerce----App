import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/login.dart';
import 'package:shared_preferences/shared_preferences.dart';
class Settings extends StatefulWidget {
  const Settings({super.key});

  @override
  State<Settings> createState() => _SettingsState();
}

class _SettingsState extends State<Settings> {
  String?uid;
  String?email;
  String?name;
  String?phone;
  String?address;
  int cart =0;
  int order =  0;
  int like=0;
  @override
  void initState() {
    super.initState();
    loadUserInfo();
  }
  Future<void> loadUserInfo() async {
    User? user = FirebaseAuth.instance.currentUser;
    final userDocRef =
    FirebaseFirestore.instance.collection('users').doc(user?.uid);
    final prefs = await SharedPreferences.getInstance();
    final userDoc = await userDocRef.get();
    final data = userDoc.data() as Map<String, dynamic>? ?? {};

    setState(() {
      uid = prefs.getString('uid');
      name = prefs.getString('name');
      email = prefs.getString('email');
      phone = prefs.getString('phone');
      address = prefs.getString('address');
      cart = data['cart'] ?? 0;
      order=data['order']??0;
      like=data['noflike']??0;
    });

  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        child: Column(
          children: [
            Container(
              padding: EdgeInsets.only(left: 20, top:40),
              child: Row(
                children: [
                  Container(
                    height: 70,
                    width: 70,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      border: Border.all(color: Colors.black, width: 2), // Black border
                    ),
                    child: ClipOval(
                      child: Image.asset(
                        'assets/images/adjust.png',
                        fit: BoxFit.cover,
                      ),
                    ),
                  ),
                  SizedBox(
                    width: 10,
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        name ?? 'Not Found',
                        style: TextStyle(
                          fontSize: 19,
                          fontWeight: FontWeight.w500,
                          fontFamily: 'Poppins'
                        ),
                      ),
                      Text(
                        uid ?? 'Not Found',
                        style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w500,
                            fontFamily: 'Poppins'
                        ),
                      ),
                    ],
                  )

                ],
              ),
            ),

            Align(
              alignment: Alignment.topLeft,
              child: Container(
                margin: EdgeInsets.only(left: 25,top: 10),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      email ??'Not available',
                      style: TextStyle(
                        fontFamily: 'Poppins',
                        fontSize: 16,
                        fontWeight: FontWeight.w500
                      ),
                    ),
                    Text(
                      phone??'Not available',
                      style: TextStyle(
                          fontFamily: 'Poppins',
                          fontSize: 14,
                          fontWeight: FontWeight.w500
                      ),
                    ),
                    Text(
                      address?? 'Not Found',
                      style: TextStyle(
                          fontFamily: 'Poppins',
                          fontSize: 14,
                          fontWeight: FontWeight.w500
                      ),
                    ),
                  ],
                ),
              ),
            ),
            SizedBox(
              height: 20,
            ),
            Container(
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  Container(
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Image.asset('assets/images/love.png',height: 30,width: 30,color: Colors.red,),
                            SizedBox(width: 5,),
                            Text(like.toString(),style: TextStyle(
                              fontFamily: 'Poppins',
                              fontSize: 19,
                            ),)
                          ],
                        ),
                        Text('Likes',style: TextStyle(
                            fontFamily: 'Poppins',
                            fontSize: 18,
                            fontWeight: FontWeight.w500
                        ),)
                      ],
                    ),
                  ),
                  Container(
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Icon(Icons.shopping_bag,color: Colors.black,size: 30,),
                            SizedBox(width: 5,),
                            Text(order.toString(),style: TextStyle(
                              fontFamily: 'Poppins',
                              fontSize: 19,
                            ),),
                          ],
                        ),
                        Text('order',style: TextStyle(
                            fontFamily: 'Poppins',
                            fontSize: 18,
                            fontWeight: FontWeight.w500
                        ),)
                      ],
                    ),
                  ),
                  Container(
                    child: Column(
                      children: [
                        Row(
                          children: [
                            Icon(Icons.shopping_cart,color: Colors.black,size: 30,),
                            SizedBox(width: 5,),
                            Text(cart.toString(),style: TextStyle(
                              fontFamily: 'Poppins',
                              fontSize: 19,
                            ),),
                          ],
                        ),
                        Text('Cart',style: TextStyle(
                            fontFamily: 'Poppins',
                            fontSize: 18,
                            fontWeight: FontWeight.w500
                        ),)
                      ],
                    ),
                  ),

                ],
              ),
            ),
            SizedBox(
              height: 370,
            ),
            Align(
              alignment: Alignment.centerRight,
              child: GestureDetector(
                onTap: () async {
                  final prefs = await SharedPreferences.getInstance();
                  await prefs.clear();
                  Navigator.pushReplacement(
                    context,
                    MaterialPageRoute(builder: (context) => Login()), // Replace with your actual home screen
                  );
                },
                child: Container(
                  width: 150,
                  margin: EdgeInsets.only(left: 25, top:25, right: 18),
                  padding: EdgeInsets.only(top:7, bottom: 7, right: 7, left:7),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(7),
                    color: Colors.black
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.power_settings_new, color: Colors.white,),
                      SizedBox(width: 5,),
                      Text(
                        'Log out',
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 18,
                          fontFamily: 'Poppins'
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),


          ],
        ),
      ),
    );
  }
}
