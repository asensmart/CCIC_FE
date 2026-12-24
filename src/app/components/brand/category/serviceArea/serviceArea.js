import { Accordian } from "../../../shared/Faq";
import ContactForm from "../../../shared/ContactForm";
import RatingCom from "../../../shared/RatingCom";
import ServiceAreas from "../../../shared/ServiceAreas";
import BookService from "../../../shared/BookService";
import BrandContent from "../../content";

export const ServiceAreaPage = ({ data, paramData }) => {
  // console.log("data --->" + JSON.stringify(data.getServices.title));

  return (
    <div className="relative bg-white text-black">
      {/* Contact Form */}
      <ContactForm intro={data.getServices.intro} Title={data?.getServices?.title} BrandName={data?.getBrand?.brandName} />

      {/* Rating */}
      <RatingCom data={{ _id: data.getBrand._id, slug: data.getBrand.slug }} />

      {/* Content */}
      <BrandContent data={data?.getServices} serviceArea={true} />

      {/* FAQ */}
      <Accordian accData={data.getServices.faqs} />

      {/* Book A service Today */}
      <BookService whatsAppNum={data?.getServices?.contactNumber} />

      {/* Service Area */}
      <ServiceAreas data={data?.getAreasByBrand} paramData={paramData} />

      {/* Google map */}
      {(() => {
        const gMap = data?.getServices?.gMap;
        const match = gMap?.match(/src="([^"]+)"/);
        const srcValue = match ? match[1] : null;
        if (!srcValue) return null;
        return (
          <div className="px-8 pb-8">
            <iframe title="Service area map"
              src={srcValue}
              width="100%"
              height={300}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        );
      })()}
    </div>
  );
};
