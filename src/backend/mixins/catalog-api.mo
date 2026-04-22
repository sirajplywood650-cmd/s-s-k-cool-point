import List "mo:core/List";
import Set "mo:core/Set";
import CatalogTypes "../types/catalog";
import Common "../types/common";
import CatalogLib "../lib/catalog";
import AuthLib "../lib/auth";

mixin (
  products : List.List<CatalogTypes.Product>,
  admins : Set.Set<Principal>,
  nextProductId : List.List<Nat>,
) {
  public query func listProducts(filter : CatalogTypes.ProductFilter) : async [CatalogTypes.Product] {
    CatalogLib.listProducts(products, filter);
  };

  public query func getProduct(id : Common.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getProduct(products, id);
  };

  public shared ({ caller }) func addProduct(input : CatalogTypes.ProductInput) : async CatalogTypes.Product {
    AuthLib.assertAdmin(admins, caller);
    let currentId = nextProductId.at(0);
    nextProductId.put(0, currentId + 1);
    CatalogLib.addProduct(products, currentId, input);
  };

  public shared ({ caller }) func updateProduct(id : Common.ProductId, input : CatalogTypes.ProductInput) : async ?CatalogTypes.Product {
    AuthLib.assertAdmin(admins, caller);
    CatalogLib.updateProduct(products, id, input);
  };

  public shared ({ caller }) func removeProduct(id : Common.ProductId) : async Bool {
    AuthLib.assertAdmin(admins, caller);
    CatalogLib.removeProduct(products, id);
  };
};
