import productImage from "@/assets/product-image.png";
import pyramidImage from "@/assets/pyramid.png";
import Image from "next/image";
import tubeImage from "@/assets/tube.png";
export const ProductShowcase = () => {
  return (
    <section className="bg-gradient-to-b from-[#FFF] to-[#D2DCFF] py-24">
      <div className="container">
        <div className="max-w- mx-auto">
          <div className="flex justify-center">
            <div className="tag">boost your productivity</div>
          </div>
          <h2 className="section-title mt-5">
            A more effective way to track progress
          </h2>
          <p className="section-desc mt-5">
            Effortlessly turn your ideas into a fully functional, responsive
            website in just minutes
          </p>
          <div className="relative">
            <Image
              src={productImage}
              alt="Product image"
              className="mt-10"
            ></Image>
            <Image
              src={pyramidImage}
              alt="Pyramid Image"
              className="hidden md:block absolute -right-36 -top-32"
              height={262}
              width={262}
            ></Image>
            <Image
              src={tubeImage}
              alt="Tube image"
              height={248}
              className="hidden md:block absolute bottom-24 -left-36"
            ></Image>
          </div>
        </div>
      </div>
    </section>
  );
};
