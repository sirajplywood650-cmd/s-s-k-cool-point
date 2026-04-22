import Common "common";

module {
  public type InquiryType = {
    #General;
    #ProductQuery;
    #ServiceQuery;
    #Complaint;
  };

  public type ContactInquiry = {
    id : Common.InquiryId;
    name : Text;
    phone : Text;
    email : Text;
    inquiryType : InquiryType;
    message : Text;
    createdAt : Common.Timestamp;
  };

  public type ContactInquiryInput = {
    name : Text;
    phone : Text;
    email : Text;
    inquiryType : InquiryType;
    message : Text;
  };
};
