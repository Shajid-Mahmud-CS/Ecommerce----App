import 'dart:convert';

import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_stripe/flutter_stripe.dart';
import 'package:http/http.dart'as http;
import 'package:myfirstproject/widgets/key.dart';

import '../widgets/color_style.dart';
import '../widgets/text_style.dart';
class Payment extends StatefulWidget {
  const Payment({super.key});

  @override
  State<Payment> createState() => _PaymentState();
}

class _PaymentState extends State<Payment> {

  double amount =0.0 ;
  Map<String, dynamic>? intentPaymentData;
  double currentBalance = 0.0;
  double selectedAmount = 0.0;

  void initState() {
    super.initState();
    loadUserBalance(); // Load balance when screen opens
  }

  showPaymentSheet() async{
    try{
      await Stripe.instance.presentPaymentSheet().then((val){
        intentPaymentData = null;
        AddUserAmount(amount);
      }).onError((errorMsg, sTrace){
        if(kDebugMode){
          print(errorMsg.toString() + sTrace.toString());
        }
      });
    }
    on StripeException catch (error){
      if(kDebugMode){
        print(error);
      }
      showDialog(context: context,
          builder: (c)=> const AlertDialog(
            content: Text("Cancel"),
          )
      );
    }
    catch(errorMsg){
      if(kDebugMode){
        print(errorMsg);
      }
      else{
        print(errorMsg.toString());
      }
    }


  }

  makeIntentForPayment(amountToBeCharged, Currency) async{
    try{
      Map<String, dynamic>? paymentInfo =
          {
            "amount": (int.parse(amountToBeCharged)*100).toString(),
            "currency": Currency,
            "payment_method_types[]": "card",
          };
      var responseFromStripeApi = await http.post(
        Uri.parse( "https://api.stripe.com/v1/payment_intents"),
        body: paymentInfo,
        headers:
          {
            "Authorization": "Bearer ${SecretKey}",
            "Content-Type": "application/x-www-form-urlencoded"
          }
      );
      print("response from Api "+ responseFromStripeApi.body);
      return jsonDecode(responseFromStripeApi.body);
    }
    catch(errorMsg){
      if(kDebugMode){
        print(errorMsg);
      }
      else{

        print(errorMsg.toString());
      }
    }

  }
  paymentSheetInitialization(amountToBeCharged, Currency) async{
      try{
        intentPaymentData= await makeIntentForPayment(amountToBeCharged, Currency);
        await Stripe.instance.initPaymentSheet(
          paymentSheetParameters: SetupPaymentSheetParameters(
            allowsDelayedPaymentMethods: true,
            paymentIntentClientSecret: intentPaymentData!["client_secret"],
            style: ThemeMode.dark,
            merchantDisplayName: "Company Name Example",
          )
        ).then((val){
          print(val);
        });
        showPaymentSheet();
      }
      catch(errorMsg, s){
        if(kDebugMode){
            print(s);
        }
        else{

          print(errorMsg);
        }
      }
  }
  Future<void> loadUserBalance() async {
    final user = FirebaseAuth.instance.currentUser;
    if (user != null) {
      final doc = await FirebaseFirestore.instance.collection('users').doc(user.uid).get();
      if (doc.exists) {
        setState(() {
          currentBalance = (doc.data()?['amount'] ?? 0).toDouble();
        });
      }
    }
  }


  Future<void> AddUserAmount(double paidAmount) async {
    try {
      final user = FirebaseAuth.instance.currentUser;
      if (user == null) {
        throw Exception("User not authenticated");
      }

      final userDocRef = FirebaseFirestore.instance.collection('users').doc(user.uid);

      await FirebaseFirestore.instance.runTransaction((transaction) async {
        final snapshot = await transaction.get(userDocRef);

        if (!snapshot.exists) {
          throw Exception("User document does not exist!");
        }

        final currentAmount = snapshot.data()?['amount'] ?? 0;

        final newAmount = currentAmount + selectedAmount;
        currentBalance = newAmount;

        transaction.update(userDocRef, {'amount': newAmount});
        await loadUserBalance();
      });

      if (kDebugMode) print("Amount Added successfully");
    } catch (e) {
      if (kDebugMode) print("Error updating amount: $e");
      rethrow;
    }

  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(

         child: Column(
           children: [
             Column(
               children: [
                 SizedBox(
                   height: 50,
                 ),
                 Text(
                   'Your Wallet',
                   style: TextStyles.large_text1
                 ),
                 Container(
                   padding: EdgeInsets.only(left: 20, right: 70, top:60, bottom: 20),
                   child: Row(
                     mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          Icon(Icons.wallet, color: Colors.black,),
                          SizedBox(
                            width: 5,
                          ),
                          Text('Current Balance :',
                            style: TextStyles.shadow_text,
                          ),
                        ],
                      ),
                      Text('\$${currentBalance}',
                        style: TextStyles.bold_text,),
                    ],
                   ),
                 ),
                 Container(
                   padding: EdgeInsets.only(left: 20, right: 70,  bottom: 20),
                   child: Row(
                     mainAxisAlignment: MainAxisAlignment.spaceBetween,
                     children: [
                       Row(
                         children: [
                           Icon(Icons.wallet, color: Colors.black,),
                           SizedBox(
                             width: 5,
                           ),
                           Text('Add Money          :',
                             style: TextStyles.shadow_text,
                           ),
                         ],
                       ),
                       Text('\$${selectedAmount.toStringAsFixed(2)}',
                         style: TextStyles.bold_text),
                     ],
                   ),
                 ),
                 
                 Container(
                   padding: EdgeInsets.only(left: 20, right: 20),
                   child: Row(
                     mainAxisAlignment: MainAxisAlignment.spaceBetween,
                     children: [

                       GestureDetector(
                         onTap: (){
                           setState(() {
                             selectedAmount = 50;
                             amount = 50;
                           });
                         },
                         child: Container(
                           padding: EdgeInsets.only(top:5, bottom: 5, right: 10, left: 10),
                           decoration: BoxDecoration(
                             border: Border.all(
                               color: Colors.black, // You can choose any color
                               width: 1.0,
                             ),
                             borderRadius: BorderRadius.circular(5),
                           ),
                           child: Text('50',style: TextStyles.shadow_text,),
                         ),
                       ),
                       GestureDetector(
                         onTap: (){
                           setState(() {
                             selectedAmount = 100;
                             amount = 100;
                           });
                         },
                         child: Container(
                           padding: EdgeInsets.only(top:5, bottom: 5, right: 10, left: 10),
                           decoration: BoxDecoration(
                             border: Border.all(
                               color: Colors.black, // You can choose any color
                               width: 1.0,
                             ),
                             borderRadius: BorderRadius.circular(5),
                           ),
                           child: Text('100',style: TextStyles.shadow_text),
                         ),
                       ),
                       GestureDetector(
                         onTap: (){
                           setState(() {
                             selectedAmount = 200;
                             amount = 200;
                           });
                         },
                         child: Container(
                           padding: EdgeInsets.only(top:5, bottom: 5, right: 10, left: 10),
                           decoration: BoxDecoration(
                             border: Border.all(
                               color: Colors.black, // You can choose any color
                               width: 1.0,
                             ),
                             borderRadius: BorderRadius.circular(5),
                           ),
                           child: Text('200',style: TextStyles.shadow_text),
                         ),
                       ),
                       GestureDetector(
                         onTap: (){
                           setState(() {
                             selectedAmount = 500;
                             amount = 500;
                           });
                         },
                         child: Container(
                           padding: EdgeInsets.only(top:5, bottom: 5, right: 10, left: 10),
                           decoration: BoxDecoration(
                             border: Border.all(
                               color: Colors.black, // You can choose any color
                               width: 1.0,
                             ),
                             borderRadius: BorderRadius.circular(5),
                           ),
                           child: Text('500',style: TextStyles.shadow_text),
                         ),
                       ),
                       GestureDetector(
                         onTap: (){
                           setState(() {
                             selectedAmount = 1000;
                             amount = 1000;
                           });
                         },
                         child: Container(
                           padding: EdgeInsets.only(top:5, bottom: 5, right: 10, left: 10),
                           decoration: BoxDecoration(
                             border: Border.all(
                               color: Colors.black, // You can choose any color
                               width: 1.0,
                             ),
                             borderRadius: BorderRadius.circular(5),
                           ),
                           child: Text('1000',style: TextStyles.shadow_text),
                         ),
                       )
                     ],
                   ),
                 )
               ],
             ),
             SizedBox(
               height: 50,
             ),

             GestureDetector(

               onTap: (){
                 paymentSheetInitialization(
                   amount.round().toString(),
                   "USD"
                 );
               },
               child: Container(
                 width: MediaQuery.of(context).size.width * .9,
                 padding: EdgeInsets.only(top: 10, bottom: 10, right: 20, left: 20),
                 decoration:  BoxDecoration(
                 color: AppColors.black_Color, // Box border
                 borderRadius: BorderRadius.circular(6), // Rounded corners
               ),
                 child: Text(
                   textAlign: TextAlign.center,
                   "Add To Wallet  ${selectedAmount.toString()} USD",
                    style:TextStyle(
                      fontSize: 19,
                      color: AppColors.white_Color,

                    ) ,
                 ),
               ),
             ),
           ],
         ),
        ),
      );

  }


}
