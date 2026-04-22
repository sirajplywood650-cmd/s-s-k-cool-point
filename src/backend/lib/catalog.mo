import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/catalog";
import Common "../types/common";

module {
  public func listProducts(
    products : List.List<Types.Product>,
    filter : Types.ProductFilter,
  ) : [Types.Product] {
    let filtered = products.filter(func(p : Types.Product) : Bool {
      let typeOk = switch (filter.acType) {
        case (?t) p.acType == t;
        case null true;
      };
      let condOk = switch (filter.condition) {
        case (?c) p.condition == c;
        case null true;
      };
      let minPriceOk = switch (filter.minPrice) {
        case (?min) p.price >= min;
        case null true;
      };
      let maxPriceOk = switch (filter.maxPrice) {
        case (?max) p.price <= max;
        case null true;
      };
      let minCapOk = switch (filter.minCapacity) {
        case (?min) p.capacityTons >= min;
        case null true;
      };
      let maxCapOk = switch (filter.maxCapacity) {
        case (?max) p.capacityTons <= max;
        case null true;
      };
      typeOk and condOk and minPriceOk and maxPriceOk and minCapOk and maxCapOk;
    });
    filtered.toArray();
  };

  public func getProduct(
    products : List.List<Types.Product>,
    id : Common.ProductId,
  ) : ?Types.Product {
    products.find(func(p : Types.Product) : Bool { p.id == id });
  };

  public func addProduct(
    products : List.List<Types.Product>,
    nextId : Nat,
    input : Types.ProductInput,
  ) : Types.Product {
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      brand = input.brand;
      model = input.model;
      acType = input.acType;
      capacityTons = input.capacityTons;
      condition = input.condition;
      price = input.price;
      originalPrice = input.originalPrice;
      imageUrl = input.imageUrl;
      description = input.description;
      inStock = input.inStock;
      createdAt = Time.now();
    };
    products.add(product);
    product;
  };

  public func updateProduct(
    products : List.List<Types.Product>,
    id : Common.ProductId,
    input : Types.ProductInput,
  ) : ?Types.Product {
    var updated : ?Types.Product = null;
    products.mapInPlace(func(p : Types.Product) : Types.Product {
      if (p.id == id) {
        let newProduct = {
          p with
          name = input.name;
          brand = input.brand;
          model = input.model;
          acType = input.acType;
          capacityTons = input.capacityTons;
          condition = input.condition;
          price = input.price;
          originalPrice = input.originalPrice;
          imageUrl = input.imageUrl;
          description = input.description;
          inStock = input.inStock;
        };
        updated := ?newProduct;
        newProduct;
      } else {
        p;
      };
    });
    updated;
  };

  public func removeProduct(
    products : List.List<Types.Product>,
    id : Common.ProductId,
  ) : Bool {
    let sizeBefore = products.size();
    let kept = products.filter(func(p : Types.Product) : Bool { p.id != id });
    if (kept.size() < sizeBefore) {
      products.clear();
      products.append(kept);
      true;
    } else {
      false;
    };
  };
};
