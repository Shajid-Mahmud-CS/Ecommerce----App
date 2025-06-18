import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/homepage.dart';
import 'package:myfirstproject/pages/login.dart';
import 'package:myfirstproject/widgets/onboarding.dart';
import 'package:myfirstproject/widgets/text_style.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:shared_preferences/shared_preferences.dart';




import '../widgets/color_style.dart';
class Signup extends StatefulWidget {
  const Signup({super.key});

  @override
  State<Signup> createState() => _SignupState();
}

class _SignupState extends State<Signup> {
  final TextEditingController _nameController = TextEditingController();
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _phoneController = TextEditingController();
  final TextEditingController _addressController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  final TextEditingController _confirmPasswordController = TextEditingController();
  bool _isVisible = false;
  bool _obscureText = true;
  int x = 0;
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
      resizeToAvoidBottomInset: true,
      body: SafeArea(
           child: SingleChildScrollView(
             child: Container(
                 height: MediaQuery.of(context).size.height,
                 child: Stack(
                 children: [
                   Container(  width: MediaQuery.of(context).size.width,
                     height: MediaQuery.of(context).size.height/1.75,
                     decoration: BoxDecoration(
                         gradient: LinearGradient(
                             begin: Alignment.topLeft,
                             end:Alignment.bottomRight,
                             colors:[
                              Colors.white,
                               Colors.white
                             ]
                         )
                     ),),
                   Container(
                     margin: EdgeInsets.only(top: MediaQuery.of(context).size.height/2.4),
                     height:MediaQuery.of(context).size.height/1.25,
                     decoration: BoxDecoration(color: Colors.black,
                       borderRadius: BorderRadius.only(topLeft:Radius.circular(20),topRight: Radius.circular(20)),

                     ),
                   ),
                   AnimatedSlide(
                     duration: Duration(milliseconds: 5000),
                     curve: Curves.easeOutBack,
                     offset: _isVisible ? Offset(0, 0) : Offset(0, 1),

                     child: Container(
                       margin: EdgeInsets.only(top: MediaQuery.of(context).size.height/6.9,left: 20,right: 20),
                       height: MediaQuery.of(context).size.height/1.65,
                       decoration: BoxDecoration(color: AppColors.white_Color,
                         borderRadius: BorderRadius.only(topLeft:Radius.circular(20),topRight: Radius.circular(20),bottomRight:Radius.circular(20),bottomLeft: Radius.circular(20) ),
                       ),
                       child: Column(
                         children: [
                           SizedBox(
                             height: 25,
                           ),
                           Text('Sign Up',
                           style: TextStyles.signuptext,
                           ),
                           SizedBox(
                             height: 10,
                           ),
                         Container(
                           margin: EdgeInsets.only(left: 15,right: 15),
                           decoration: BoxDecoration(
                           border: Border.all(color: Colors.black, width: 1.2), // Box border
                           borderRadius: BorderRadius.circular(5), // Rounded corners
                            ),
                           child: SizedBox(
                             height: 40,
                             child: TextField(
                               controller: _nameController,
                               decoration: InputDecoration(
                                 prefixIcon: Icon(Icons.person, color: Colors.black,),
                                 hintText: "Enter Name . . .", // Placeholder text
                                 border: InputBorder.none, // Removes default border
                                 contentPadding: EdgeInsets.symmetric(vertical: 10,horizontal: 5), // Padding inside the TextField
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
                                 controller: _emailController,
                                 decoration: InputDecoration(
                                   prefixIcon: Icon(Icons.email, color: Colors.black,),
                                   hintText: "Enter Email . . .", // Placeholder text
                                   border: InputBorder.none, // Removes default border
                                   contentPadding: EdgeInsets.symmetric(vertical: 10, horizontal: 5), // Padding inside the TextField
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
                                 controller: _phoneController,
                                 decoration: InputDecoration(
                                   prefixIcon: Icon(Icons.call),
                                   hintText: "Enter Mobile No . . .", // Placeholder text
                                   border: InputBorder.none, // Removes default border
                                   contentPadding: EdgeInsets.symmetric(vertical: 10, horizontal: 5), // Padding inside the TextField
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
                                 controller: _addressController,
                                 decoration: InputDecoration(
                                   prefixIcon: Icon(Icons.location_on, color:Colors.black),
                                   hintText: "Enter Address . . .", // Placeholder text
                                   border: InputBorder.none, // Removes default border
                                   contentPadding: EdgeInsets.symmetric(vertical: 10,horizontal: 5), // Padding inside the TextField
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
                                 controller: _passwordController,
                                 obscureText: _obscureText,
                                 decoration: InputDecoration(

                                   prefixIcon: Icon(Icons.password, color:Colors.black),
                                   hintText: "Enter Password . . .", // Placeholder text
                                   border: InputBorder.none, // Removes default border
                                   contentPadding: EdgeInsets.symmetric(vertical: 10,horizontal: 5),
                                   suffixIcon: IconButton(
                                     icon: Icon(
                                       _obscureText ? Icons.visibility_off : Icons.visibility, // Toggle icon
                                       color: Colors.black
                                     ),
                                     onPressed: () {
                                       setState(() {
                                         _obscureText = !_obscureText; // Toggle visibility
                                       });
                                     },
                                   ),// Padding inside the TextField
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
                                 controller: _confirmPasswordController,
                                 obscureText: _obscureText,
                                 decoration: InputDecoration(

                                   prefixIcon: Icon(Icons.password, color:Colors.black),
                                   hintText: "Confirm Password . . .", // Placeholder text
                                   border: InputBorder.none, // Removes default border
                                   contentPadding: EdgeInsets.symmetric(vertical: 10,horizontal: 5),
                                   suffixIcon: IconButton(
                                     icon: Icon(
                                         _obscureText ? Icons.visibility_off : Icons.visibility, // Toggle icon
                                         color: Colors.black
                                     ),
                                     onPressed: () {
                                       setState(() {
                                         _obscureText = !_obscureText; // Toggle visibility
                                       });
                                     },
                                   ),// Padding inside the TextField
                                 ),
                               ),
                             ),
                           ),
                           SizedBox(
                             height: 10,
                           ),
                           GestureDetector(
                             onTap:_signupUser ,
                             child: Container(

                               width: MediaQuery.of(context).size.width,
                               margin: EdgeInsets.symmetric(horizontal: 15),
                               padding: EdgeInsets.only(top: 10,bottom: 10),
                               decoration: BoxDecoration(
                                 color: Colors.black, // Box border
                                 borderRadius: BorderRadius.circular(10), // Rounded corners
                               ),
                               child: Text(
                                 'Sign up',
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
                             height: 10,
                           ),
                           GestureDetector(
                             onTap: () {
                               Navigator.push(
                                 context,
                                 MaterialPageRoute(builder: (context) => Login()), // Replace with your login page widget
                               );
                             },
                             child: Text(
                               'Already have an account? Sign in',
                               style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)
                             ),
                           )

                         ],
                       ),
                     ),
                   )
                 ],
               ),
             ),
           ),
      ),
    );
  }
  Future<void> _signupUser() async {
    final name = _nameController.text.trim();
    final email = _emailController.text.trim();
    final phone = _phoneController.text.trim();
    final address = _addressController.text.trim();
    final password = _passwordController.text.trim();
    final confirmPassword = _confirmPasswordController.text.trim();

    if (name.isEmpty || email.isEmpty || phone.isEmpty || address.isEmpty || password.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Please fill all fields")),
      );
      return;
    }

    if (password != confirmPassword) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Passwords do not match")),
      );
      return;
    }

    try {
      final userCredential = await FirebaseAuth.instance.createUserWithEmailAndPassword(
        email: email,
        password: password,
      );
      final uid = userCredential.user?.uid;
      if (uid == null) {
        throw Exception("User UID is null");
      }

      await FirebaseFirestore.instance.collection("users").doc(uid).set({
        'name': name,
        'email': email,
        'phone': phone,
        'address': address,
        'uid': uid,
        'amount':x,
        'noflike':0,
        'order':0,
        'cart':0,
        'createdAt': Timestamp.now(),
      });
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('uid', uid);
      await prefs.setString('name', name);
      await prefs.setString('email', email);
      await prefs.setString('phone', phone);
      await prefs.setString('address', address);


      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Sign up successful")),
      );
      Navigator.pushReplacement(
        context,
        MaterialPageRoute(builder: (context) => OnBoarding()),
      );
    } on FirebaseAuthException catch (e) {
      print("FirebaseAuthException: ${e.code} - ${e.message}");
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Auth Error: ${e.message}")),
      );
    } catch (e) {
      print("General Error: ${e.toString()}");
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text("Error: ${e.toString()}")),
      );
    }
  }



}
