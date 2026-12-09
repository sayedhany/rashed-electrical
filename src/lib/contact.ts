export const contact = {
  phoneDisplay: "0115 580 4733",
  phoneTel: "+201155804733",
  whatsappE164: "201155804733",
  email: "sayedhany975@gmail.com",
  address: "Gesr El Suez, Cairo",
  serviceArea:
    "Greater Cairo · El Obour · 10th of Ramadan · 6th of October · Gesr El Suez · El Salam · Ismailia Desert Road",
} as const;

export function whatsappUrl(text: string) {
  return `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(text)}`;
}
