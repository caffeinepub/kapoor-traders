import Text "mo:core/Text";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Map "mo:core/Map";

actor {
  type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
  };

  module Product {
    public func compare(product1 : Product, product2 : Product) : Order.Order {
      Nat.compare(product1.id, product2.id);
    };
  };

  type Booking = {
    id : Nat;
    customerName : Text;
    customerPhone : Text;
    productId : Nat;
    quantity : Nat;
    totalPrice : Nat;
  };

  module Booking {
    public func compare(booking1 : Booking, booking2 : Booking) : Order.Order {
      Nat.compare(booking1.id, booking2.id);
    };
  };

  let products = Map.empty<Nat, Product>();
  let bookings = Map.empty<Nat, Booking>();
  var nextBookingId = 1;

  public shared ({ caller }) func createBooking(customerName : Text, customerPhone : Text, productId : Nat, quantity : Nat) : async Booking {
    let newBookingId = nextBookingId;
    nextBookingId += 1;

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let booking : Booking = {
          id = newBookingId;
          customerName;
          customerPhone;
          productId;
          quantity;
          totalPrice = product.price * quantity;
        };

        bookings.add(newBookingId, booking);
        booking;
      };
    };
  };

  public query ({ caller }) func getProductCatalog() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getBooking(bookingId : Nat) : async ?Booking {
    bookings.get(bookingId);
  };
};
