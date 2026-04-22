import List "mo:core/List";
import Set "mo:core/Set";
import InquiryTypes "../types/inquiries";
import Common "../types/common";
import InquiriesLib "../lib/inquiries";
import AuthLib "../lib/auth";

mixin (
  inquiries : List.List<InquiryTypes.ContactInquiry>,
  admins : Set.Set<Principal>,
  nextInquiryId : List.List<Nat>,
) {
  public shared func submitInquiry(input : InquiryTypes.ContactInquiryInput) : async InquiryTypes.ContactInquiry {
    let currentId = nextInquiryId.at(0);
    nextInquiryId.put(0, currentId + 1);
    InquiriesLib.submitInquiry(inquiries, currentId, input);
  };

  public shared ({ caller }) func listAllInquiries() : async [InquiryTypes.ContactInquiry] {
    AuthLib.assertAdmin(admins, caller);
    InquiriesLib.listInquiries(inquiries);
  };

  public shared ({ caller }) func getInquiry(id : Common.InquiryId) : async ?InquiryTypes.ContactInquiry {
    AuthLib.assertAdmin(admins, caller);
    InquiriesLib.getInquiry(inquiries, id);
  };
};
