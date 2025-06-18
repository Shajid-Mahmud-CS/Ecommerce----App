import 'package:flutter/material.dart';
import 'package:myfirstproject/pages/cart.dart';
import 'package:myfirstproject/widgets/bottomNav.dart';

import '../class_path/cart_fetch.dart';
class CartDescription extends StatefulWidget {
  final CartItem item;
  const CartDescription({super.key, required this.item});

  @override
  State<CartDescription> createState() => _CartDescriptionState();
}

class _CartDescriptionState extends State<CartDescription> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        child: Column(
          children: [
            Container(
              margin: EdgeInsets.only(left: 20,right: 20,top: 20),
              decoration: BoxDecoration(
                border: Border.all(
                  width: .2,
                  color: Colors.grey,
                ),
                borderRadius: BorderRadius.circular(10),
              ),
              alignment: Alignment.center,
              child: Image.network(
                widget.item.image,
                width: 400,
                height:300 ,
                fit: BoxFit.contain,
              ),
            ),
            Container(
              alignment: Alignment.topLeft,
              margin: EdgeInsets.only(left: 22, top:15,right: 20),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.start,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text( 'Product Name : '+ widget.item.productName,
                  style: TextStyle(
                    fontSize: 18,
                    fontFamily: 'Poppins',
                    fontWeight: FontWeight.w500
                  )
                    ,),
                  Text('Price : '+widget.item.price.toString(),
                      style: TextStyle(
                          fontSize: 18,
                          fontFamily: 'Poppins',
                          fontWeight: FontWeight.w500
                      )),
                  Text('Quantity : '+widget.item.quantity.toString(),
                      style: TextStyle(
                          fontSize: 18,
                          fontFamily: 'Poppins',
                          fontWeight: FontWeight.w500
                      )),
                  Text('Product Id : '+widget.item.productId,
                      style: TextStyle(
                          fontSize: 18,
                          fontFamily: 'Poppins',
                          fontWeight: FontWeight.w500
                      )),
                  SizedBox(
                    height: 15,
                  ),
                  Text(

                    "Step into sweetness with these adorable kicks! With a charming design and just the right pop of personality, these shoes are made for twirling through your day in comfort and style. Soft, snug, and oh-so-cute — they’re the perfect pair to bring a little joy to every step.",
                      style: TextStyle(
                          fontSize: 14,
                          fontFamily: 'Poppins',
                          fontWeight: FontWeight.w500
                      ),
                    textAlign: TextAlign.justify,
                  ),

                ],
              ),
            ),
            Align(
              alignment: Alignment.centerRight,
              child: GestureDetector(
                onTap: (){
                  Navigator.push(
                    context,
                    MaterialPageRoute(builder: (context) => bottomNav()), // Replace with your login page widget
                  );
                },
                child: Container(
                  margin: EdgeInsets.only(right: 20,top: 30),
                  width: 150,
                  height: 40,
                  decoration: BoxDecoration(
                    color: Colors.black,
                    borderRadius: BorderRadius.circular(5)

                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.arrow_back_ios, color: Colors.white,),
                      Text(
                        'Go back',
                        style: TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w500,
                          fontSize: 18
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            )
          ],

        ),
      ),
    );
  }
}
