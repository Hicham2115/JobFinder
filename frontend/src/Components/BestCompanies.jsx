import React from "react";

function BestCompanies() {
  const companies = [
    {
      id: 1,
      name: "Facebook",
      vacancies: 40,
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      name: "Google",
      vacancies: 40,
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      bgColor: "bg-red-50",
    },
    {
      id: 3,
      name: "Android",
      vacancies: 40,
      logo: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Android_robot.svg",
      bgColor: "bg-green-50",
    },
    {
      id: 4,
      name: "Lenovo",
      vacancies: 40,
      logo: "https://jobnova-shreethemes.vercel.app/static/media/lenovo-logo.ad2ec171d6df96c88b9e.png",
      bgColor: "bg-red-50",
    },
    {
      id: 5,
      name: "Spotify",
      vacancies: 40,
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
      bgColor: "bg-green-50",
    },
    {
      id: 6,
      name: "LinkedIn",
      vacancies: 40,
      logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
      bgColor: "bg-blue-50",
    },
  ];

  return (
    <div className="bg-gray-50 py-16 mt-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Find Best Companies.
            </h2>
            <p className="text-lg text-gray-500 mb-12 leading-relaxed">
              Search all the open positions on the web. Get your own
              personalized salary estimate. Read reviews on over 30000+
              companies worldwide.
            </p>

            {/* Companies Grid */}
            <div className="grid grid-cols-2 gap-6">
              {companies.map((company) => (
                <div
                  key={company.id}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-12 h-12 ${company.bgColor} rounded-xl flex items-center justify-center p-2`}
                    >
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {company.name}
                      </h3>
                      <p className="text-gray-500 text-sm">
                        {company.vacancies} vacancy
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Video/Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              {/* Office Background Image */}
              <div
                className="w-full h-130 bg-cover bg-center relative"
                style={{
                  backgroundImage: `url('https://jobnova-shreethemes.vercel.app/static/media/ab03.2b6e24b09b3690407ec5.jpg')`,
                }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BestCompanies;
