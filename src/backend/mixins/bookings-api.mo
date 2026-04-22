import List "mo:core/List";
import Set "mo:core/Set";
import BookingTypes "../types/bookings";
import Common "../types/common";
import BookingsLib "../lib/bookings";
import AuthLib "../lib/auth";

mixin (
  bookings : List.List<BookingTypes.ServiceBooking>,
  admins : Set.Set<Principal>,
  nextBookingId : List.List<Nat>,
) {
  public shared func submitBooking(input : BookingTypes.ServiceBookingInput) : async BookingTypes.ServiceBooking {
    let currentId = nextBookingId.at(0);
    nextBookingId.put(0, currentId + 1);
    BookingsLib.createBooking(bookings, currentId, input);
  };

  public query func getBooking(id : Common.BookingId) : async ?BookingTypes.ServiceBooking {
    BookingsLib.getBooking(bookings, id);
  };

  public shared ({ caller }) func listAllBookings() : async [BookingTypes.ServiceBooking] {
    AuthLib.assertAdmin(admins, caller);
    BookingsLib.listBookings(bookings);
  };

  public shared ({ caller }) func updateBookingStatus(id : Common.BookingId, status : BookingTypes.BookingStatus) : async ?BookingTypes.ServiceBooking {
    AuthLib.assertAdmin(admins, caller);
    BookingsLib.updateBookingStatus(bookings, id, status);
  };
};
