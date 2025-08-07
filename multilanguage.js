document.addEventListener("DOMContentLoaded", function() {
    const languageSelector = document.getElementById("languageSelector");
    const translations = {
      en: {
        heroTitle: "Ride with Excellence",
        heroSubtitle: "Your Reliable Partner in Transport & Logistics",
        bookNow: "Book Now",
        servicesTitle: "Our Services",
        serviceFastPickup: "Fast Pickup",
        serviceSafeJourney: "Safe Journey",
        serviceLogistics: "Logistics Solutions",
        pickupLabel: "From:",
        dropLabel: "To:",
        dateLabel: "Date:",
        distanceLabel: "Distance (km):"
      },
      hi: {
        heroTitle: "उत्कृष्ट सवारी करें",
        heroSubtitle: "परिवहन और लॉजिस्टिक्स में आपका विश्वसनीय साथी",
        bookNow: "अब बुक करें",
        servicesTitle: "हमारी सेवाएं",
        serviceFastPickup: "तेजी से उठाना",
        serviceSafeJourney: "सुरक्षित यात्रा",
        serviceLogistics: "लॉजिस्टिक्स समाधान",
        pickupLabel: "से:",
        dropLabel: "तक:",
        dateLabel: "तारीख:",
        distanceLabel: "दूरी (किमी):"
      },
      kn: {
        heroTitle: "ಅತ್ಯುತ್ತಮ ಪ್ರಯಾಣ",
        heroSubtitle: "ಪರಿವಹಣೆ ಮತ್ತು ಲಾಜಿಸ್ಟಿಕ್ಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ನಂಬಬಹುದಾದ ಪಾಲುದಾರ",
        bookNow: "ಈಗ ಬುಕ್ ಮಾಡಿ",
        servicesTitle: "ನಮ್ಮ ಸೇವೆಗಳು",
        serviceFastPickup: "ವೇಗದ ಪಿಕ್ ಅಪ್",
        serviceSafeJourney: "ಸುರಕ್ಷಿತ ಪ್ರಯಾಣ",
        serviceLogistics: "ಲಾಜಿಸ್ಟಿಕ್ಸ್ ಪರಿಹಾರಗಳು",
        pickupLabel: "ಇಲ್ಲಿ:",
        dropLabel: "ಅಲ್ಲಿ:",
        dateLabel: "ದಿನಾಂಕ:",
        distanceLabel: "ದೂರ (ಕಿಮೀ):"
      }
    };
  
    // Function to update text on the page
    function translatePage(lang) {
      document.getElementById("heroTitle").textContent = translations[lang].heroTitle;
      document.getElementById("heroSubtitle").textContent = translations[lang].heroSubtitle;
      document.getElementById("bookNowBtn").textContent = translations[lang].bookNow;
      document.getElementById("servicesTitle").textContent = translations[lang].servicesTitle;
      document.getElementById("serviceFastPickup").textContent = translations[lang].serviceFastPickup;
      document.getElementById("serviceSafeJourney").textContent = translations[lang].serviceSafeJourney;
      document.getElementById("serviceLogistics").textContent = translations[lang].serviceLogistics;
      // Update additional elements as needed...
    }
  
    // Set default language or load saved language from localStorage
    let currentLang = localStorage.getItem("currentLanguage") || "en";
    translatePage(currentLang);
  
    if (languageSelector) {
      languageSelector.value = currentLang;
      languageSelector.addEventListener("change", function() {
        currentLang = this.value;
        localStorage.setItem("currentLanguage", currentLang);
        translatePage(currentLang);
      });
    }
  });
  