import Common "common";

module {
  public type ServiceType = {
    #Installation;
    #Repair;
    #AnnualMaintenance;
    #GasRefill;
    #DeepCleaning;
  };

  public type BookingStatus = {
    #Pending;
    #Confirmed;
    #TechnicianAssigned;
    #Completed;
  };

  public type ServiceBooking = {
    id : Common.BookingId;
    customerName : Text;
    phone : Text;
    serviceType : ServiceType;
    acModel : Text;
    address : Text;
    preferredDate : Text;
    preferredTime : Text;
    status : BookingStatus;
    notes : Text;
    createdAt : Common.Timestamp;
  };

  public type ServiceBookingInput = {
    customerName : Text;
    phone : Text;
    serviceType : ServiceType;
    acModel : Text;
    address : Text;
    preferredDate : Text;
    preferredTime : Text;
    notes : Text;
  };
};
