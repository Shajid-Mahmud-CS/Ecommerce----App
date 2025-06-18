import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/homepage.dart';
import 'package:myfirstproject/pages/signup.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:myfirstproject/widgets/bottomNav.dart';
import 'package:myfirstproject/widgets/text_style.dart'; // Ensure this import is valid
import 'package:myfirstproject/class_path/onboarding_item.dart'; // Ensure this import is valid

class OnBoarding extends StatefulWidget {


  const OnBoarding({super.key});


  @override
  State<OnBoarding> createState() => _OnBoardingState();
}

class _OnBoardingState extends State<OnBoarding> {
  late PageController _controller;
  int currentIndex = 0;
  Map<String, dynamic>? userData;
  bool isLoading = true;
  @override
  void initState() {
    _controller = PageController(initialPage: 0);
    super.initState();

  }



  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          PageView.builder(
            controller: _controller,
            physics: const BouncingScrollPhysics(),
            itemCount: items.length,
            onPageChanged: (int index) {
              setState(() {
                currentIndex = index;
              });
            },
            itemBuilder: (_, i) {
              return Stack(
                children: [
                  Positioned.fill(
                    child: Image.asset(
                      items[i].pic, // Use the global 'items' list
                      fit: BoxFit.cover,
                    ),
                  ),
                  Align(
                    alignment: Alignment.bottomCenter,
                    child: Container(
                      padding: const EdgeInsets.only(top: 20, right: 15, left: 15),
                      height: 400,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.center,
                        children: [
                          Text(
                            items[i].title, // Use the global 'items' list
                            style: TextStyles.signbord,
                          ),
                          const SizedBox(height: 30),
                          Text(
                            items[i].description, // Use the global 'items' list
                            style: TextStyles.signbord1,
                            textAlign: TextAlign.justify,
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              );
            },
          ),
          Positioned(
            bottom: 200,
            left: 0,
            right: 0,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(
                items.length, // Use the global 'items' list
                    (index) => Container(
                  margin: const EdgeInsets.symmetric(horizontal: 4.0),
                  width: currentIndex == index ? 18 : 8,
                  height: currentIndex == index ? 12 : 8,
                  decoration: BoxDecoration(
                    color: currentIndex == index ? Colors.white : Colors.black,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
            ),
          ),
          Positioned(
            bottom: 70,
            left: MediaQuery.of(context).size.width * 0.80,
            right: MediaQuery.of(context).size.width * 0.0,
            child: GestureDetector(
               onTap: (){
                 if (currentIndex < items.length - 1) {
                   // Go to next page
                   setState(() {
                     currentIndex++;
                   });
                   _controller.nextPage(
                     duration: const Duration(milliseconds: 500),
                     curve: Curves.easeInOut,
                   );
                 }
                 else{
                   Navigator.pushReplacement(
                     context,
                     MaterialPageRoute(builder: (context) => bottomNav()),
                   );
                 }
               },
              child: Container(
                  child: Text( currentIndex < items.length - 1 ? 'Next' : 'Go . .',
                  style: TextStyles.medium_text,
                  ),
              ),
            ),
          )

        ],
      ),
    );
  }
}
