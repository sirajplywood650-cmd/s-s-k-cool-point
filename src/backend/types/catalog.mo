import Common "common";

module {
  public type AcType = { #Split; #Window; #Inverter };
  public type Condition = { #New; #Refurbished };

  public type Product = {
    id : Common.ProductId;
    name : Text;
    brand : Text;
    model : Text;
    acType : AcType;
    capacityTons : Float;
    condition : Condition;
    price : Nat;
    originalPrice : ?Nat;
    imageUrl : Text;
    description : Text;
    inStock : Bool;
    createdAt : Common.Timestamp;
  };

  public type ProductInput = {
    name : Text;
    brand : Text;
    model : Text;
    acType : AcType;
    capacityTons : Float;
    condition : Condition;
    price : Nat;
    originalPrice : ?Nat;
    imageUrl : Text;
    description : Text;
    inStock : Bool;
  };

  public type ProductFilter = {
    acType : ?AcType;
    condition : ?Condition;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    minCapacity : ?Float;
    maxCapacity : ?Float;
  };
};
