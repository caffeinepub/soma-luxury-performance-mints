import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";

import MixinStorage "blob-storage/Mixin";

actor {
  include MixinStorage();

  // Product Types
  type ProductId = Nat;
  type Product = {
    id : ProductId;
    name : Text;
    description : Text;
    priceInr : Nat;
    ingredients : [Ingredient];
    benefits : [Text];
    certifications : [Text];
    usageTiming : Text;
  };

  type Ingredient = {
    name : Text;
    origin : Text;
    function : Text;
  };

  // Data Structures
  let products = List.empty<Product>();
  let inventory = Map.empty<ProductId, Nat>();
  let ritualProducts = Map.empty<ProductId, Product>();

  public shared ({ caller }) func addProduct(product : Product, stock : Nat) : async () {
    products.add(product);
    ritualProducts.add(product.id, product);
    inventory.add(product.id, stock);
  };

  public shared ({ caller }) func decreaseStock(productID : Nat, quantity : Nat) : async Bool {
    switch (inventory.get(productID)) {
      case (null) { false };
      case (?stock) {
        if (stock >= quantity) {
          inventory.add(productID, stock - quantity);
          true;
        } else {
          false;
        };
      };
    };
  };

  public query ({ caller }) func getProductById(id : ProductId) : async ?Product {
    ritualProducts.get(id);
  };

  public shared ({ caller }) func getStock(productID : ProductId) : async Nat {
    switch (inventory.get(productID)) {
      case (null) { 0 };
      case (?stock) { stock };
    };
  };
};
