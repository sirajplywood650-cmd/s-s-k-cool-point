import List "mo:core/List";
import Set "mo:core/Set";
import Time "mo:core/Time";
import CatalogTypes "types/catalog";
import BookingTypes "types/bookings";
import InquiryTypes "types/inquiries";
import CatalogLib "lib/catalog";
import CatalogApi "mixins/catalog-api";
import BookingsApi "mixins/bookings-api";
import InquiriesApi "mixins/inquiries-api";
import AuthApi "mixins/auth-api";

actor {
  let admins = Set.empty<Principal>();
  let products = List.empty<CatalogTypes.Product>();
  let bookings = List.empty<BookingTypes.ServiceBooking>();
  let inquiries = List.empty<InquiryTypes.ContactInquiry>();
  let nextProductId = List.singleton<Nat>(1);
  let nextBookingId = List.singleton<Nat>(1);
  let nextInquiryId = List.singleton<Nat>(1);

  // Seed sample data on first run (products list will be empty initially)
  do {
    let seedProducts : [CatalogTypes.ProductInput] = [
      // New ACs
      {
        name = "Daikin 1.5 Ton Inverter Split AC";
        brand = "Daikin";
        model = "FTKF50TV";
        acType = #Inverter;
        capacityTons = 1.5;
        condition = #New;
        price = 38000;
        originalPrice = ?45000;
        imageUrl = "";
        description = "5-star inverter split AC with PM 2.5 filter. Ideal for medium rooms. Saves up to 40% electricity vs non-inverter.";
        inStock = true;
      },
      {
        name = "Voltas 1 Ton Window AC";
        brand = "Voltas";
        model = "123 LZF";
        acType = #Window;
        capacityTons = 1.0;
        condition = #New;
        price = 22000;
        originalPrice = ?27000;
        imageUrl = "";
        description = "3-star window AC with auto-restart and sleep mode. Perfect for small rooms up to 100 sq ft.";
        inStock = true;
      },
      {
        name = "LG 2 Ton Dual Inverter Split AC";
        brand = "LG";
        model = "PS-Q24YNZE";
        acType = #Split;
        capacityTons = 2.0;
        condition = #New;
        price = 52000;
        originalPrice = ?62000;
        imageUrl = "";
        description = "5-star dual inverter split AC with Wi-Fi control. Great for large living rooms and offices.";
        inStock = true;
      },
      // Second-hand / Refurbished ACs
      {
        name = "Samsung 1.5 Ton Split AC (Refurbished)";
        brand = "Samsung";
        model = "AR18NV3HFTR";
        acType = #Split;
        capacityTons = 1.5;
        condition = #Refurbished;
        price = 14500;
        originalPrice = ?38000;
        imageUrl = "";
        description = "Fully serviced and tested refurbished split AC. 90-day S.S.K. Cool Point warranty. Excellent cooling at an unbeatable price.";
        inStock = true;
      },
      {
        name = "Carrier 1 Ton Window AC (Second-Hand)";
        brand = "Carrier";
        model = "CAW12SN1N8F0";
        acType = #Window;
        capacityTons = 1.0;
        condition = #Refurbished;
        price = 8500;
        originalPrice = ?22000;
        imageUrl = "";
        description = "Good condition second-hand window AC. Cleaned, gas-recharged, and ready to install. Perfect budget buy for small rooms.";
        inStock = true;
      },
      {
        name = "Hitachi 1.5 Ton Inverter Split AC (Refurbished)";
        brand = "Hitachi";
        model = "RSF518HBEA";
        acType = #Inverter;
        capacityTons = 1.5;
        condition = #Refurbished;
        price = 16500;
        originalPrice = ?42000;
        imageUrl = "";
        description = "Premium refurbished inverter AC by Hitachi. Fully overhauled with new filters and gas. 60-day service guarantee included.";
        inStock = true;
      },
    ];

    var idCounter = 1;
    for (input in seedProducts.vals()) {
      let _ = CatalogLib.addProduct(products, idCounter, input);
      idCounter += 1;
    };
    nextProductId.put(0, idCounter);
  };

  include AuthApi(admins);
  include CatalogApi(products, admins, nextProductId);
  include BookingsApi(bookings, admins, nextBookingId);
  include InquiriesApi(inquiries, admins, nextInquiryId);
};
