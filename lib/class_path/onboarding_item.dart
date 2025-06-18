class OnboardingItem {
  final String title;
  final String description;
  final String pic;

  OnboardingItem({
    required this.title,
    required this.description,
    required this.pic,
  });
}

// Define the list of onboarding items globally
final List<OnboardingItem> items = [
  OnboardingItem(
    title: 'Run Your Best Race',
    description:
    'Elevate your performance with the perfect pair of running shoes. Shop the latest athletic footwear to keep you comfortable and ahead of the game!',
    pic: 'assets/images/ten.jpg',
  ),
  OnboardingItem(
    title: 'Step into Style',
    description:
    'Discover trendy footwear that blends comfort with fashion. Perfect for every occasion, from casual outings to making a statement.',
    pic: 'assets/images/model.jpg',
  ),
  OnboardingItem(
    title: 'Shop Your Favorites',
    description:
    'Experience effortless shopping with our curated collection. Find the perfect pair to match your style and needs, right at your fingertips.',
    pic: 'assets/images/shopingbag.jpg',
  ),
];
