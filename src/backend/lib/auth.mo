import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func isAdmin(
    admins : Set.Set<Principal>,
    caller : Principal,
  ) : Bool {
    admins.contains(caller);
  };

  public func registerAdmin(
    admins : Set.Set<Principal>,
    caller : Principal,
  ) : Bool {
    if (admins.size() > 0) {
      return false; // Admin already registered; only first caller becomes admin
    };
    admins.add(caller);
    true;
  };

  public func assertAdmin(
    admins : Set.Set<Principal>,
    caller : Principal,
  ) {
    if (not admins.contains(caller)) {
      Runtime.trap("Unauthorized: caller is not an admin");
    };
  };
};
