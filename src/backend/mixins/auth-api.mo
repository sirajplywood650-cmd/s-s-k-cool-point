import Set "mo:core/Set";
import AuthLib "../lib/auth";

mixin (admins : Set.Set<Principal>) {
  public shared ({ caller }) func registerAdmin() : async Bool {
    AuthLib.registerAdmin(admins, caller);
  };

  public query ({ caller }) func isAdmin() : async Bool {
    AuthLib.isAdmin(admins, caller);
  };
};
