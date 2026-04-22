import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/inquiries";
import Common "../types/common";

module {
  public func submitInquiry(
    inquiries : List.List<Types.ContactInquiry>,
    nextId : Nat,
    input : Types.ContactInquiryInput,
  ) : Types.ContactInquiry {
    let inquiry : Types.ContactInquiry = {
      id = nextId;
      name = input.name;
      phone = input.phone;
      email = input.email;
      inquiryType = input.inquiryType;
      message = input.message;
      createdAt = Time.now();
    };
    inquiries.add(inquiry);
    inquiry;
  };

  public func listInquiries(
    inquiries : List.List<Types.ContactInquiry>,
  ) : [Types.ContactInquiry] {
    inquiries.toArray();
  };

  public func getInquiry(
    inquiries : List.List<Types.ContactInquiry>,
    id : Common.InquiryId,
  ) : ?Types.ContactInquiry {
    inquiries.find(func(i : Types.ContactInquiry) : Bool { i.id == id });
  };
};
