import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/bookings";
import Common "../types/common";

module {
  public func createBooking(
    bookings : List.List<Types.ServiceBooking>,
    nextId : Nat,
    input : Types.ServiceBookingInput,
  ) : Types.ServiceBooking {
    let booking : Types.ServiceBooking = {
      id = nextId;
      customerName = input.customerName;
      phone = input.phone;
      serviceType = input.serviceType;
      acModel = input.acModel;
      address = input.address;
      preferredDate = input.preferredDate;
      preferredTime = input.preferredTime;
      status = #Pending;
      notes = input.notes;
      createdAt = Time.now();
    };
    bookings.add(booking);
    booking;
  };

  public func listBookings(
    bookings : List.List<Types.ServiceBooking>,
  ) : [Types.ServiceBooking] {
    bookings.toArray();
  };

  public func getBooking(
    bookings : List.List<Types.ServiceBooking>,
    id : Common.BookingId,
  ) : ?Types.ServiceBooking {
    bookings.find(func(b : Types.ServiceBooking) : Bool { b.id == id });
  };

  public func updateBookingStatus(
    bookings : List.List<Types.ServiceBooking>,
    id : Common.BookingId,
    status : Types.BookingStatus,
  ) : ?Types.ServiceBooking {
    var updated : ?Types.ServiceBooking = null;
    bookings.mapInPlace(func(b : Types.ServiceBooking) : Types.ServiceBooking {
      if (b.id == id) {
        let newBooking = { b with status };
        updated := ?newBooking;
        newBooking;
      } else {
        b;
      };
    });
    updated;
  };
};
