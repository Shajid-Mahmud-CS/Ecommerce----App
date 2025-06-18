import 'package:curved_navigation_bar/curved_navigation_bar.dart';
import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/homepage.dart';
import 'package:myfirstproject/pages/payment.dart';
import '../pages/cart.dart';
import '../pages/news.dart';
import '../pages/order.dart';
import '../pages/settings.dart';

class bottomNav extends StatefulWidget {
  const bottomNav({super.key});

  @override
  State<bottomNav> createState() => _bottomNavState();
}

class _bottomNavState extends State<bottomNav> {
  int currentIndex = 0;
  List<Widget> page = [];
  late Widget currentPage;
  late Homepage home;
  late Cart cart;
  late Order order;
  late Settings settings;
  late Payment payment;
  late News news;

  @override
  void initState() {
    super.initState();
    home = Homepage();
    cart = Cart();
    order = Order();
    settings = Settings();
    payment = Payment();
    news = News();
    page = [home, cart, order, payment,news, settings];
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      extendBody: true, // Allow content behind curved nav
      bottomNavigationBar: SafeArea(
        top: false,
        child: CurvedNavigationBar(
          height: 55,
          backgroundColor: Colors.transparent,
          color: Colors.black, // inner color of nav bar
          animationDuration: Duration(milliseconds: 500),
          onTap: (int index) {
            setState(() {
              currentIndex = index;
            });
          },
          items: [
            Icon(Icons.home_filled, color: Colors.white),
            Icon(Icons.shopping_cart, color: Colors.white),
            Icon(Icons.shopping_bag_sharp, color: Colors.white),
            Icon(Icons.wallet, color: Colors.white),
            Icon(Icons.newspaper, color: Colors.white),
            Icon(Icons.settings, color: Colors.white),

          ],
        ),
      ),
      body: page[currentIndex],
    );
  }
}
