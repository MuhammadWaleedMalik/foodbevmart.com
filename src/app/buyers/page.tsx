"use client";

import { useState } from "react";

export default function ForBuyersPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex flex-col min-h-screen">
   
   
      <main className="flex-grow">
        <main className="flex flex-col gap-12 items-center font-sans text-[#060A5D] bg-[#fefffe]">
          {/* Hero Section */}
          <section className="flex justify-center py-8 mb-8">
            <div className="container flex justify-between items-center gap-8 flex-col md:flex-row-reverse px-4 lg:px-2">
              <div className="w-full md:w-1/2 flex flex-col gap-6">
                <h1 className="font-bold text-4xl lg:text-5xl">
                  Food & beverage sourcing made simple
                </h1>
                <div className="text-lg lg:text-xl">
                  Create product requests and invite suppliers from our database
                  and your network. Receive quotes, compare offers, and chat
                  directly with verified food & beverage suppliers.
                </div>
                <a
                  id="signup-btn"
                  className="btn font-bold btn-blue rounded-full w-[240px] justify-center"
                  href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup"
                >
                  Create a request
                </a>
              </div>
              <div className="sm:h-auto md:w-[590px] md:h-[520px] max-w-[500px] max-h-[460px] flex items-center justify-center">
                <img
                  alt="Buyers Illustration"
                  className="w-full h-full object-contain"
                  src="https://frontend-taupe-five-56.vercel.app/icons/new-buyers_suppliers/Buyers.svg"
                />
              </div>
            </div>
          </section>

          {/* Why buyers trust Torg */}
          <section className="container flex flex-col justify-between gap-14 mb-12">
            <h2 className="font-bold text-3xl lg:text-4xl px-4 text-center">
              Why buyers trust Torg
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {/* Supplier Database */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Supplier Database"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/database.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Supplier Database
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Access the largest and most enriched base of suppliers in
                    F&B available at your fingertips, including product
                    capabilities and certifications.
                  </p>
                </div>
              </div>
              {/* Efficiency */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Efficiency"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/efficiency.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Efficiency
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Place your requests in minutes and receive introductions and
                    offers from relevant suppliers in a few weeks.
                  </p>
                </div>
              </div>
              {/* Verification */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Verification"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/verified.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Verification
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Work with verified, quality suppliers only. All our
                    suppliers are vetted and verified.
                  </p>
                </div>
              </div>
              {/* Own the dialog */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Own the dialog"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/chat.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Own the dialog
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Chat directly with suppliers producing your requested
                    product range. Discuss specifications and negotiate offers.
                  </p>
                </div>
              </div>
              {/* Fair Prices */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Fair Prices"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/price.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Fair Prices
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Get quotes below your target price, compare offers, and
                    renegotiate to get the fairest price.
                  </p>
                </div>
              </div>
              {/* Workflow management */}
              <div className="px-4 max-w-full">
                <div className="w-fit mx-auto">
                  <div className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px] ml-2">
                    <img
                      alt="Workflow management"
                      className="w-full h-full"
                      src="https://frontend-taupe-five-56.vercel.app/icons/supplier.svg"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl mb-2 font-bold">
                    Workflow management
                  </h3>
                  <p className="lg:w-72 text-sm sm:text-base">
                    Simplify your workflow with our suite of tools, from tender
                    management, to chats, and supplier management.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Torg for Buyers CTA */}
          <section className="bg-[#f2f7ff] w-full flex justify-center py-8">
            <div className="container flex flex-col-reverse md:flex-row justify-between gap-14 px-5">
              <div className="flex flex-1 max-w-[560px]">
                <img
                  className="h-auto w-auto object-contain"
                  alt="Buyer"
                  src="https://frontend-taupe-five-56.vercel.app/images/for-buyers/buyer-image.png"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center gap-6 text-deep_navy">
                <div className="font-bold text-lg text-brandeis_blue">
                  TORG FOR BUYERS
                </div>
                <h2 className="font-bold text-3xl lg:text-4xl">
                  Product sourcing made simple
                </h2>
                <ul className="flex flex-col marker:text-brandeis_blue text-lg gap-4 list-disc lg:w-4/5 px-4">
                  <li>
                    Search through Europe's largest database for food & beverage
                    manufacturers,{" "}
                    <b>
                      with 150,000+ certified suppliers
                    </b>{" "}
                    in private label and foodservice categories
                  </li>
                  <li>
                    Set up tenders and request supplier introductions in
                    minutes, to get the fairest price and best products
                  </li>
                  <li>
                    Chat and renegotiate offers in a few clicks with relevant
                    suppliers only, to build strong supplier relationships
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </main>
      </main>



      {/* Modal */}
      <div
        className={`fixed top-0 left-0 w-screen h-screen bg-cyan_gray/[.40] z-[999] overflow-y-auto transition-opacity duration-300 ${
          isModalOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none invisible"
        }`}
        onClick={closeModal}
      >
        <div
          className="w-[700px] max-w-full h-auto drop-shadow-sm rounded-2xl my-12 font-sans text-deep_navy-black bg-white mx-auto py-8 px-8 sm:px-12 transform transition-all duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col justify-center items-center gap-2">
            <img
              alt="Torg"
              loading="lazy"
              width="40"
              height="40"
              decoding="async"
              src="/cp-assets/images/TorgLogo_Emblem_Primary.png"
            />
            <div className="font-bold text-xl sm:text-2xl">Torg For Buyers</div>
            <div className="text-sm sm:text-base">
              Sign up as a buyer and enjoy below benefits:
            </div>
          </div>
          <div className="flex flex-col mt-6 gap-4">
            <div className="flex flex-row w-full gap-2 justify-between items-center">
              <div className="w-[50px] h-[50px]">
                <svg width="100%" height="100%" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M419 408.014a1 1 0 0 0-.05.006 1 1 0 0 0-.12.013 1 1 0 0 0-.105.026 1 1 0 0 0-.104.035 1 1 0 0 0-.105.05 1 1 0 0 0-.09.057 1 1 0 0 0-.086.069 1 1 0 0 0-.047.037l-2 2a1 1 0 0 0 0 1.414 1 1 0 0 0 1.414 0l.293-.293v3.586a1 1 0 0 0 1 1 1 1 0 0 0 1-1v-3.586l.293.293a1 1 0 0 0 1.414 0 1 1 0 0 0 0-1.414l-1.97-1.971a1 1 0 0 0-.407-.266 1 1 0 0 0-.002 0 1 1 0 0 0-.004-.002 1 1 0 0 0-.2-.045 1 1 0 0 0-.026-.004 1 1 0 0 0-.098-.006z"
                    style={{ color: "#0063ff", fill: "#0063ff", fillRule: "evenodd", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 4.1 }}
                    transform="translate(-396 -388)"
                  ></path>
                  <path
                    d="M408 389.014c-2.638 0-5.039.593-6.857 1.623-1.819 1.03-3.143 2.588-3.143 4.472v17.805c0 1.885 1.324 3.446 3.143 4.477 1.818 1.03 4.219 1.623 6.857 1.623 2.546 0 4.865-.553 6.656-1.52a6.96 6.96 0 0 0 4.344 1.52c3.854 0 7-3.146 7-7s-3.146-7-7-7c-.34 0-.673.025-1 .072v-9.977c0-1.884-1.324-3.443-3.143-4.472-1.818-1.03-4.219-1.623-6.857-1.623zm0 2c2.332 0 4.432.548 5.871 1.363s2.129 1.802 2.129 2.732c0 .931-.69 1.922-2.129 2.737-1.439.815-3.539 1.363-5.871 1.363-2.332 0-4.432-.548-5.871-1.363S400 396.04 400 395.109c0-.93.69-1.917 2.129-2.732 1.439-.815 3.539-1.363 5.871-1.363zm-8 7.795c.35.283.733.545 1.143.777 1.818 1.03 4.219 1.623 6.857 1.623s5.039-.593 6.857-1.623c.41-.232.793-.494 1.143-.777v2.236c0 .93-.69 1.92-2.129 2.734-1.439.815-3.539 1.366-5.871 1.366-2.332 0-4.432-.55-5.871-1.366-1.439-.815-2.129-1.803-2.129-2.734zm0 5.933c.35.284.733.545 1.143.778 1.818 1.03 4.219 1.625 6.857 1.625s5.039-.595 6.857-1.625a8.37 8.37 0 0 0 1.143-.778v.95a7.04 7.04 0 0 0-3.82 4.755c-1.212.396-2.645.631-4.18.631-2.332 0-4.432-.548-5.871-1.363S400 407.91 400 406.98zm19 2.272c2.773 0 5 2.226 5 5 0 2.773-2.227 5-5 5a4.985 4.985 0 0 1-4.96-5.631 1 1 0 0 0 .017-.133 4.984 4.984 0 0 1 3.119-3.895 1 1 0 0 0 .289-.103c.483-.154 1-.238 1.535-.238zm-19 3.664c.35.283.733.545 1.143.777 1.818 1.03 4.219 1.623 6.857 1.623 1.431 0 2.79-.178 4.025-.502.1 1.249.53 2.407 1.204 3.387-1.39.635-3.218 1.05-5.229 1.05-2.332 0-4.432-.547-5.871-1.363-1.439-.815-2.129-1.805-2.129-2.736Z"
                    style={{ color: "#020730", fill: "#020730", fillRule: "evenodd", strokeLinecap: "round", strokeLinejoin: "round", strokeMiterlimit: 4.1 }}
                    transform="translate(-396 -388)"
                  ></path>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm sm:text-base">
                  Supplier Database
                </div>
                <div className="text-sm sm:text-base">
                  Access the largest and most enriched base of suppliers in F&B
                  available at your fingertips, including product capabilities
                  and certifications.
                </div>
              </div>
            </div>
            <div className="flex flex-row w-full gap-2 justify-between items-center">
              <div className="w-[50px] h-[50px]">
                <svg width="100%" height="100%" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M25 4.16667C13.5 4.16667 4.16669 13.5 4.16669 25C4.16669 36.5 13.5 45.8333 25 45.8333C36.5 45.8333 45.8334 36.5 45.8334 25C45.8334 13.5 36.5 4.16667 25 4.16667ZM25 41.6667C15.7917 41.6667 8.33335 34.2083 8.33335 25C8.33335 15.7917 15.7917 8.33333 25 8.33333C34.2084 8.33333 41.6667 15.7917 41.6667 25C41.6667 34.2083 34.2084 41.6667 25 41.6667ZM26.0417 14.5833H22.9167V26.0417L32.7084 31.9583L34.2709 29.3958L26.0417 24.4792V14.5833Z"
                    fill="#020730"
                  ></path>
                  <path
                    d="M29.1667 12.5C29.1667 14.25 27.75 15.8333 25.8333 15.8333C23.9167 15.8333 22.5 14.25 22.5 12.5C22.5 10.75 23.9167 9.16667 25.8333 9.16667C27.75 9.16667 29.1667 10.75 29.1667 12.5Z"
                    fill="#0063FF"
                  ></path>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm sm:text-base">
                  Efficiency
                </div>
                <div className="text-sm sm:text-base">
                  Place your requests in minutes and receive introductions and
                  offers from relevant suppliers in a few weeks.
                </div>
              </div>
            </div>
            <div className="flex flex-row w-full gap-2 justify-between items-center">
              <div className="h-[50px] w-[50px]">
                <svg width="100%" height="100%" viewBox="0 0 82 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M80.6818 49.8734L70.821 29.4304C71.9033 23.7785 71.3021 9.10759 71.5426 3.21518C71.5426 2.49367 70.821 1.8924 70.0995 2.01265L63.4856 2.97468C56.6312 3.9367 49.6565 3.21518 43.0426 0.810122C42.321 0.569616 40.7577 -0.272156 40.1565 0.0886035C33.0615 2.97468 25.3654 4.05696 17.6692 2.97468L11.0553 2.01265C10.3337 1.8924 9.61221 2.49367 9.61221 3.21518C9.73246 8.86708 9.25145 23.538 10.2135 28.9494L0.352702 49.2721C-0.48907 50.8354 0.232434 53 1.91598 53.7215L7.44767 56.3671C9.01096 57.2088 11.1755 56.4873 11.897 54.8038L12.4982 53.6012L14.6629 54.5633C15.3844 54.924 15.9856 55.6455 15.9856 56.4873L16.2261 58.4114L14.5426 61.2974C12.6185 64.424 15.2641 68.8734 18.9919 68.6329C17.9097 72.8417 22.84 76.3291 26.4476 73.8038C27.4097 76.0886 30.2957 77.2911 32.5805 76.3291C33.5425 80.5379 39.435 81.3797 41.4793 77.5316L42.6818 75.3671L46.1691 77.4114C49.0552 79.2151 53.0236 76.8101 52.9033 73.443C55.7894 74.0443 58.6755 71.2785 58.3147 68.3924C61.0805 68.5126 63.3653 65.5063 62.6438 62.8607C65.5299 62.5 67.2134 59.0126 66.0109 56.4873L69.1375 55.1645C69.859 56.8481 72.0236 57.6898 73.5869 56.8481L79.1185 54.2025C80.802 53.6012 81.5235 51.5569 80.6818 49.8734ZM12.1375 4.65822L17.3084 5.37974C25.1248 6.46202 33.0616 5.37974 40.5173 2.49367C47.8527 5.37974 55.9097 6.46202 63.7261 5.37974L68.897 4.65822C68.7767 8.26581 69.1375 22.4557 68.6565 25.8228C67.8147 25.1012 66.4919 24.7405 65.4096 25.1012C65.7704 22.3354 65.5299 12.8354 65.5299 9.8291C65.5299 9.10759 64.8084 8.50632 64.0869 8.62657C56.2704 9.70885 48.3337 8.86708 40.878 6.10126C40.6375 5.98101 40.2767 5.98101 40.0362 6.10126C32.5805 8.74683 24.6438 9.70885 16.8274 8.50632C16.1059 8.38607 15.3843 8.98733 15.3843 9.70885C15.3843 12.2342 15.2641 21.8544 15.5046 24.2595C14.4223 23.8987 13.0996 24.1392 12.2578 24.981C12.0173 22.3354 12.2577 7.66455 12.1375 4.65822ZM11.5362 49.7531L9.61221 53.7215C9.3717 54.0823 8.89066 54.3228 8.5299 54.0823L2.99829 51.4367C2.63753 51.1962 2.39703 50.7152 2.63754 50.3544C3.35906 48.9114 13.3401 28.1076 13.8211 27.2658C14.0616 26.905 14.5425 26.6645 14.9033 26.905L20.435 29.5506C20.7957 29.7911 21.0362 30.2721 20.7957 30.6329C20.1945 31.9557 12.4983 47.9493 11.5362 49.7531ZM17.5489 65.8671C16.4666 65.2658 15.9856 63.7025 16.7071 62.6202L18.6312 59.1329L20.1945 56.4873C20.5552 55.886 21.0362 55.5253 21.7577 55.405C23.6818 54.924 25.3654 57.2088 24.4033 58.8924C24.0426 59.3734 23.4413 60.4557 23.2008 61.0569L20.916 65.0253C20.1944 66.1076 18.7514 66.5886 17.5489 65.8671ZM26.5679 69.4746C26.4476 69.8354 25.8463 70.6772 25.7261 71.0379C24.0425 73.6835 20.0742 71.3987 21.6375 68.6329C22.9603 66.4683 24.8843 62.7405 26.3273 60.5759C28.0109 58.8924 30.7768 60.4557 30.2958 62.7405C30.1755 63.3417 29.3337 64.5443 28.9729 65.1455C29.0932 65.1455 26.5679 69.4746 26.5679 69.4746ZM32.9413 73.0822C31.378 75.6076 27.6502 73.8038 28.6122 71.0379L31.2578 66.4683C31.6185 65.9873 32.34 64.424 32.821 64.0633C34.2641 62.7405 36.7894 63.943 36.6692 65.8671C36.6692 66.5886 36.3084 67.1898 35.9476 67.7911C35.3463 68.9936 33.5425 71.8797 32.9413 73.0822ZM42.802 70.4367L39.3147 76.4493C38.1122 78.4936 34.8654 77.6519 34.8654 75.2468C34.8654 74.7658 34.9856 74.405 35.2261 74.0443C35.3464 73.924 39.0742 67.1898 39.0742 67.5506C40.9983 65.6265 44.2451 67.9114 42.802 70.4367ZM50.2577 74.7658C49.6565 75.7278 48.454 76.0886 47.4919 75.4873L44.0046 73.443C44.6058 72.3607 45.5679 71.0379 45.6881 69.7152C45.8084 69.7152 47.9729 71.0379 47.9729 71.0379L49.5363 71.8797C50.378 72.481 50.7388 73.8038 50.2577 74.7658ZM63.6058 59.6139C63.1248 60.5759 61.802 60.9367 60.84 60.3354C58.7957 59.2531 52.0615 55.2848 50.0172 53.962C48.5742 53.1202 47.3717 55.2848 48.6945 56.1266L56.7514 60.9367L59.2767 62.3797C61.5615 63.7025 59.6375 67.0696 57.2324 65.8671C56.8717 65.7468 46.8907 59.4936 46.2894 59.1329C44.8464 58.2911 43.6438 60.3354 44.9666 61.2974L54.8274 67.4303C57.2324 68.7531 55.0678 72.3607 52.783 71.0379L49.1754 68.9936L44.7261 66.4683C43.5236 64.6645 40.9983 63.943 39.0742 64.7848C38.473 62.1392 35.3464 60.4557 32.821 61.4177C32.34 58.8924 29.6944 57.2088 27.1691 57.6898C26.8084 53.1202 21.0363 51.4367 18.2704 55.1645C17.7894 53.962 16.9476 53 15.7451 52.519L13.5805 51.5569C15.3843 47.8291 19.3527 39.5316 21.2768 35.8038C22.8401 36.5253 25.2451 38.0886 27.0489 37.6076L33.5425 36.5253C34.6248 36.405 35.7071 36.5253 36.5489 37.0063L38.5932 37.9683L29.2134 44.2215C28.2514 44.8228 27.7704 45.7848 27.7704 46.8671C27.7704 47.9493 28.1312 48.9114 28.9729 49.6329L30.1755 50.5949C31.7388 51.7974 33.7831 52.2785 35.7071 51.7974L46.5299 48.7911C47.3717 48.5506 48.2135 48.6709 48.935 49.1519L62.7641 56.9683C62.8844 57.0886 63.0046 57.2088 63.1248 57.3291C63.9666 57.6898 64.0868 58.7721 63.6058 59.6139ZM64.4476 54.6835L50.2577 46.7468C49.416 46.2658 48.454 46.0253 47.4919 46.0253C46.7704 45.7848 36.0679 49.0316 35.1059 49.1519C33.9034 49.5126 32.7008 49.1519 31.7387 48.4304L30.5362 47.4683C30.0552 47.1076 30.0552 46.3861 30.6565 46.0253C31.9793 45.0633 42.6818 37.9683 43.6438 37.2468C45.0869 36.2848 47.0109 35.924 48.6945 36.405L55.1881 38.0886C56.8716 38.5696 58.6755 37.9683 60.2387 37.1266L67.935 53L64.4476 54.6835ZM78.5172 51.6772C78.397 51.9177 78.2767 52.038 78.0362 52.1582L72.5046 54.8038C71.4223 55.2848 71.1818 53.8417 70.821 53.2405C70.5805 52.8797 60.84 32.5569 60.2387 31.3544C59.9982 30.9937 60.2387 30.3924 60.5995 30.2721L66.1312 27.6266C66.4919 27.5063 66.8527 27.5063 67.0932 27.7468C67.2134 27.7468 68.2957 30.1519 68.4159 30.2721L78.5172 51.0759C78.5172 51.1962 78.5172 51.4367 78.5172 51.6772Z"
                    fill="#020730"
                  ></path>
                  <path
                    d="M59.2768 34.962C58.3148 35.5633 57.1122 36.1645 56.0299 35.8038L49.5363 34.1202C46.53 33.2785 43.5237 34.3607 41.1186 36.1645C39.7958 35.5633 37.1502 34 35.7072 33.8797C34.0237 33.3987 28.6123 34.7215 26.6882 34.962C26.2072 35.0823 25.7261 34.962 25.3654 34.7215L22.4794 33.2785L23.0806 31.9557C24.0426 30.2721 23.4414 28.1076 21.6376 27.2658L18.2705 25.7025C17.9097 22.5759 18.03 14.6392 18.03 11.3924C25.6059 12.2342 33.4224 11.3924 40.6375 8.74683C47.8527 11.3924 55.5489 12.2342 63.2451 11.3924C63.2451 15.1202 63.4856 22.8164 62.8844 26.424L59.6375 27.9873C58.7958 28.3481 58.1945 29.0696 57.954 29.9114C57.1123 31.4747 58.6755 33.519 59.2768 34.962Z"
                    fill="#0063FF"
                  ></path>
                </svg>
              </div>
              <div className="flex-1">
                <div className="font-bold text-sm sm:text-base">
                  Verification
                </div>
                <div className="text-sm sm:text-base">
                  Work directly with verified, quality suppliers only. All our
                  suppliers are vetted and verified.
                </div>
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col mt-6 justify-center items-center gap-4">
            <a
              id="modal-signup-btn"
              href="https://app.usetorg.com/sign-up?type=Buyer&mode=Access%20-%20Signup"
              className="new-btn font-bold btn-blue w-[240px] justify-center"
            >
              SIGN UP FOR FREE
              <svg
                className="stroke-current fill-current"
                xmlns="http://www.w3.org/2000/svg"
                width="1.2em"
                height="1.2em"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  d="M13.3 17.275q-.3-.3-.288-.725t.313-.725L16.15 13H5q-.425 0-.713-.288T4 12q0-.425.288-.713T5 11h11.15L13.3 8.15q-.3-.3-.3-.713t.3-.712q.3-.3.713-.3t.712.3L19.3 11.3q.15.15.213.325t.062.375q0 .2-.063.375t-.212.325l-4.6 4.6q-.275.275-.687.275t-.713-.3Z"
                ></path>
              </svg>
            </a>
            <div
              id="close-modal-btn"
              className="text-cyan_gray underline text-lg cursor-pointer hover:no-underline"
              onClick={closeModal}
            >
              Cancel
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}