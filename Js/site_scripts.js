const partnersData = [
  {
    src: "images/partners/partner-bustout.png",
    alt: "Partner Bus Tours",
  },
  {
    src: "images/partners/partner-cabinrentak.png",
    alt: "Partner Cabin Rental",
  },
  {
    src: "images/partners/partner-campingadv.png",
    alt: "Partner Camping Adventures",
  },
  {
    src: "images/partners/partner-collegetours.png",
    alt: "Partner College Tours",
  },
  {
    src: "images/partners/partner-rentalbike.png",
    alt: "Partner Bike Rentals",
  },
  {
    src: "images/partners/partner-tourgroup.png",
    alt: "Partner Tour Group",
  },
];

const partnersList = document.getElementById("partners");

if (partnersList) {
  partnersData.forEach((partner) => {
    const li = document.createElement("li");
    li.className = "partner col-12 col-sm-6 col-md-4 col-lg-2";

    const badge = document.createElement("span");
    badge.className = "partner-badge";

    const img = document.createElement("img");
    img.src = partner.src;
    img.alt = partner.alt;

    badge.appendChild(img);
    li.appendChild(badge);
    partnersList.appendChild(li);
  });
}
