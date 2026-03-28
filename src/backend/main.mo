import Float "mo:core/Float";
import Text "mo:core/Text";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Float;
    category : Text;
    imageUrl : Text;
    rating : Float;
    reviewCount : Nat;
    isNew : Bool;
    inStock : Bool;
  };

  let productCatalog = Map.fromIter<Nat, Product>([
    (
      1,
      {
        id = 1;
        name = "Wireless Headphones";
        description = "Noise-cancelling over-ear headphones with Bluetooth connectivity.";
        price = 99.99;
        category = "Electronics";
        imageUrl = "https://images.pexels.com/photos/374777/pexels-photo-374777.jpeg";
        rating = 4.5;
        reviewCount = 120;
        isNew = false;
        inStock = true;
      },
    ),
    (
      2,
      {
        id = 2;
        name = "Men's T-Shirt";
        description = "100% cotton casual t-shirt in various colors.";
        price = 19.99;
        category = "Clothing";
        imageUrl = "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg";
        rating = 4.2;
        reviewCount = 50;
        isNew = true;
        inStock = true;
      },
    ),
    (
      3,
      {
        id = 3;
        name = "Smartphone";
        description = "Latest model with high-resolution display and dual cameras.";
        price = 599.99;
        category = "Electronics";
        imageUrl = "https://images.pexels.com/photos/113850/pexels-photo-113850.jpeg";
        rating = 4.7;
        reviewCount = 200;
        isNew = true;
        inStock = false;
      },
    ),
    (
      4,
      {
        id = 4;
        name = "Women's Running Shoes";
        description = "Lightweight and comfortable running shoes for women.";
        price = 79.99;
        category = "Footwear";
        imageUrl = "https://images.pexels.com/photos/19090/pexels-photo.jpg";
        rating = 4.3;
        reviewCount = 80;
        isNew = false;
        inStock = true;
      },
    ),
    (
      5,
      {
        id = 5;
        name = "Smartwatch";
        description = "Fitness tracker with heart rate monitor and GPS.";
        price = 149.99;
        category = "Electronics";
        imageUrl = "https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg";
        rating = 4.6;
        reviewCount = 95;
        isNew = false;
        inStock = true;
      },
    ),
    (
      6,
      {
        id = 6;
        name = "Leather Wallet";
        description = "Classic bifold wallet made from genuine leather.";
        price = 29.99;
        category = "Accessories";
        imageUrl = "https://images.pexels.com/photos/412375/pexels-photo-412375.jpeg";
        rating = 4.1;
        reviewCount = 35;
        isNew = true;
        inStock = true;
      },
    ),
    (
      7,
      {
        id = 7;
        name = "Women's Jeans";
        description = "Stretch-denim jeans with a slim fit.";
        price = 49.99;
        category = "Clothing";
        imageUrl = "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg";
        rating = 4.4;
        reviewCount = 60;
        isNew = false;
        inStock = true;
      },
    ),
    (
      8,
      {
        id = 8;
        name = "Bluetooth Speaker";
        description = "Portable speaker with deep bass and long battery life.";
        price = 39.99;
        category = "Electronics";
        imageUrl = "https://images.pexels.com/photos/1261799/pexels-photo-1261799.jpeg";
        rating = 4.5;
        reviewCount = 110;
        isNew = true;
        inStock = false;
      },
    ),
  ].values());
  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  type CartItemWithProduct = {
    product : Product;
    quantity : Nat;
    subtotal : Float;
  };

  let shoppingCarts = Map.empty<Text, List.List<CartItem>>();

  func getCartList(cartKey : Text) : List.List<CartItem> {
    switch (shoppingCarts.get(cartKey)) {
      case (?cart) { cart };
      case (null) { Runtime.trap("Cart not found") };
    };
  };

  public query ({ caller }) func listProducts() : async [Product] {
    productCatalog.values().toArray();
  };

  public query ({ caller }) func getProduct(id : Nat) : async Product {
    switch (productCatalog.get(id)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found!") };
    };
  };

  public shared ({ caller }) func addToCart(cartKey : Text, productId : Nat, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    if (not productCatalog.containsKey(productId)) { Runtime.trap("Product does not exist") };

    let cart = shoppingCarts.get(cartKey);
    let cartList = switch (cart) {
      case (?existingCart) {
        let currentList = existingCart;
        var found = false;
        let updatedList = currentList.map<CartItem, CartItem>(
          func(item) {
            if (item.productId == productId) {
              found := true;
              { productId = item.productId; quantity = item.quantity + quantity };
            } else { item };
          }
        );
        if (not found) {
          updatedList.add({ productId; quantity });
        };
        updatedList;
      };
      case (null) {
        let newList = List.singleton<CartItem>({ productId; quantity });
        newList;
      };
    };
    shoppingCarts.add(cartKey, cartList);
  };

  public shared ({ caller }) func removeFromCart(cartKey : Text, productId : Nat) : async () {
    let cartList = getCartList(cartKey);
    let updatedCart = cartList.filter(func(item) { item.productId != productId });
    shoppingCarts.add(cartKey, updatedCart);
  };

  public shared ({ caller }) func updateCartItemQuantity(cartKey : Text, productId : Nat, newQuantity : Nat) : async () {
    if (newQuantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    let cartList = getCartList(cartKey);
    let updatedCart = cartList.map<CartItem, CartItem>(
      func(item) {
        if (item.productId == productId) {
          { productId = item.productId; quantity = newQuantity };
        } else { item };
      }
    );
    shoppingCarts.add(cartKey, updatedCart);
  };

  public shared ({ caller }) func getCart(cartKey : Text) : async [CartItemWithProduct] {
    let cartList = getCartList(cartKey);
    cartList.map<CartItem, CartItemWithProduct>(
      func(item) {
        let product = switch (productCatalog.get(item.productId)) {
          case (?p) { p };
          case (null) { Runtime.trap("Product not found") };
        };
        {
          product;
          quantity = item.quantity;
          subtotal = product.price * item.quantity.toFloat();
        };
      }
    ).toArray();
  };

  public shared ({ caller }) func clearCart(cartKey : Text) : async () {
    shoppingCarts.remove(cartKey);
  };

  public shared ({ caller }) func getCartTotal(cartKey : Text) : async Float {
    let cartList = switch (shoppingCarts.get(cartKey)) {
      case (?c) { c };
      case (null) { return 0 };
    };
    var total = 0.0;
    for (item in cartList.values()) {
      let product = productCatalog.get(item.productId);
      switch (product) {
        case (?p) { total += p.price * item.quantity.toFloat() };
        case (null) {};
      };
    };
    total;
  };
};
