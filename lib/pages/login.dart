import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/homepage.dart';
import 'package:myfirstproject/pages/signup.dart';
import 'package:myfirstproject/widgets/bottomNav.dart';
import 'package:myfirstproject/widgets/color_style.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:myfirstproject/widgets/onboarding.dart';
import 'package:shared_preferences/shared_preferences.dart';



class Login extends StatefulWidget {
  const Login({super.key});

  @override

  State<Login> createState() => _LoginState();
}

class _LoginState extends State<Login> {
  final TextEditingController emailController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();
  bool _isVisible = false;

  @override
  void initState() {
    super.initState();
    Future.delayed(Duration(milliseconds: 100), () {
      setState(() {
        _isVisible = true; // triggers upward animation
      });
    });
  }
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        child: Stack(
          children: [
            Container(
              width: MediaQuery.of(context).size.width,
              height: MediaQuery.of(context).size.height / 1.75,
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    Colors.white,
                    Colors.white,
                  ],
                ),
              ),
            ),
            Container(
              margin: EdgeInsets.only(
                top: MediaQuery.of(context).size.height / 2.5,
              ),
              height: MediaQuery.of(context).size.height / 1.25,
              decoration: BoxDecoration(
                color: Colors.black, // Replace with AppColors.blue_Color if defined
                borderRadius: const BorderRadius.only(
                  topLeft: Radius.circular(20),
                  topRight: Radius.circular(20),
                ),
              ),
            ),
              AnimatedSlide(
                  duration: Duration(milliseconds: 5000),
                  curve: Curves.easeOutBack,
                  offset: _isVisible ? Offset(0, 0) : Offset(0, 1),
                child: Container(
                  margin: EdgeInsets.only(top: MediaQuery.of(context).size.height/4.4,left: 20,right: 20),
                  height: MediaQuery.of(context).size.height/2.7,
                  decoration: BoxDecoration(color: AppColors.white_Color,
                    borderRadius: BorderRadius.only(topLeft:Radius.circular(20),topRight: Radius.circular(20),bottomRight:Radius.circular(20),bottomLeft: Radius.circular(20) ),
                  ),
                  child: Column(
                    children: [
                      SizedBox(
                        height: 25,
                      ),
                      Text(
                        'Log in',
                        style: TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w600
                        ),
                      ),
                      SizedBox(
                        height: 15,
                      ),
                      SizedBox(
                        height: 40,
                        child: Container(
                          margin: EdgeInsets.only(left: 15,right: 15),
                          decoration: BoxDecoration(
                            border: Border.all(color: Colors.black, width: 1.2), // Box border
                            borderRadius: BorderRadius.circular(5), // Rounded corners
                          ),
                          child: TextField(
                            controller: emailController,
                            decoration: InputDecoration(
                              prefixIcon: Icon(Icons.mail, color: Colors.black,),
                              hintText: "Enter Email . . .", // Placeholder text
                              border: InputBorder.none, // Removes default border
                              contentPadding: EdgeInsets.symmetric(vertical: 9,horizontal: 5), // Padding inside the TextField
                            ),
                          ),
                        ),
                      ),
                      SizedBox(
                        height: 10,
                      ),
                      SizedBox(
                        height: 40,
                        child: Container(
                          margin: EdgeInsets.only(left: 15,right: 15),
                          decoration: BoxDecoration(
                            border: Border.all(color: Colors.black, width: 1.2), // Box border
                            borderRadius: BorderRadius.circular(5), // Rounded corners
                          ),
                          child: TextField(
                            controller: passwordController,
                            decoration: InputDecoration(
                              prefixIcon: Icon(Icons.password, color: Colors.black,),
                              hintText: "Enter password . . .", // Placeholder text
                              border: InputBorder.none, // Removes default border
                              contentPadding: EdgeInsets.symmetric(vertical: 9,horizontal: 5), // Padding inside the TextField
                            ),
                          ),
                        ),
                      ),
                      SizedBox(
                        height: 20,
                      ),
                      GestureDetector(
                        onTap: loginUser,
                        child: Container(
                          width: MediaQuery.of(context).size.width,
                          margin: EdgeInsets.symmetric(horizontal: 15),
                          padding: EdgeInsets.only(top: 10,bottom: 10),
                          decoration: BoxDecoration(
                            color: Colors.black, // Box border
                            borderRadius: BorderRadius.circular(10), // Rounded corners
                          ),
                          child: Text(
                            'Log in',
                            textAlign: TextAlign.center,
                            style: TextStyle(
                                color: Colors.white,
                                fontFamily: 'poppins',
                                fontWeight: FontWeight.w500,
                                fontSize: 17
                            ),

                          ),
                        ),
                      ),
                    SizedBox(
                      height:15,
                    ),
                    GestureDetector(
                      onTap: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(builder: (context) => Signup()), // Replace with your login page widget
                        );
                      },
                      child: Text(
                        "Don't have an account? Sign up",
                            style: TextStyle(
                              fontWeight: FontWeight.w600,
                              fontSize: 15
                            ),
                      ),
                    )
                    ],
                  ),


                ),
              )

          ],
        ),
      ),
    );
  }
  void loginUser() async {
    String email = emailController.text.trim();
    String password = passwordController.text.trim();

    if (email.isEmpty || password.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Please enter both email and password')),
      );
      return;
    }

    try {
      UserCredential userCred = await FirebaseAuth.instance
          .signInWithEmailAndPassword(email: email, password: password);

      String uid = userCred.user!.uid;

      // Optionally fetch user data from Firestore
      DocumentSnapshot userDoc = await FirebaseFirestore.instance
          .collection('users')
          .doc(uid)
          .get();

      if (userDoc.exists) {
        Map<String, dynamic> data = userDoc.data() as Map<String, dynamic>;

        // Save user data to SharedPreferences
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('uid', uid);
        await prefs.setString('name', data['name'] ?? '');
        await prefs.setString('email', data['email'] ?? '');
        await prefs.setString('phone', data['phone'] ?? '');
        await prefs.setString('address', data['address'] ?? '');

        // Navigate to home/dashboard page
        Navigator.pushReplacement(
          context,
          MaterialPageRoute(builder: (context) => bottomNav()), // Replace with your actual home screen
        );
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('User data not found in Firestore')),
        );
      }
    } on FirebaseAuthException catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.message ?? 'Login failed')),
      );
    }
  }


}
