// Centralized configuration for A2P 10DLC compliance
export const config = {
  companyName: "J.I Capital LLC",
  businessType: "LLC",
  industry: "Financial Services",
  ownerName: "Juliano Iglesias",
  
  address: {
    street: "1340 S Dixie Highway",
    city: "Coral Gables",
    state: "Florida",
    zip: "33146",
    country: "United States"
  },
  
  phone: "+1 (786) 631-0129",
  phoneRaw: "+17866310129",
  email: "info@jicapitalllc.com",
  domain: "jicapitalllc.com",
  
  smsBrand: "J.I Capital LLC",
  useCase: "appointment reminders, service updates, and important notifications",
  messageFrequency: "Message frequency varies based on your interactions and preferences",
  
  legal: {
    state: "Florida",
    lastUpdated: "January 2026"
  }
};

export const formatAddress = (): string => {
  const { street, city, state, zip } = config.address;
  return `${street}, ${city}, ${state} ${zip}`;
};

export const formatFullAddress = (): string => {
  const { street, city, state, zip, country } = config.address;
  return `${street}, ${city}, ${state} ${zip}, ${country}`;
};

export const getHelpText = (): string => {
  return `Text HELP to ${config.phone} for assistance`;
};

export const getStopText = (): string => {
  return `Reply STOP to ${config.phone} to unsubscribe at any time`;
};

export const getOptInLanguage = (): string => {
  return `I consent to receive SMS messages from ${config.companyName} related to ${config.useCase}. ${config.messageFrequency}. Message & data rates may apply. Reply STOP to unsubscribe, HELP for help. See our Terms of Service and Privacy Policy.`;
};

export const getContactOptInLanguage = (): string => {
  return `If you wish to receive SMS text messages from ${config.companyName}, please check the box below. By checking this box, you give consent to receive SMS for ${config.useCase} according to our Terms and Conditions and Privacy Policy. ${config.messageFrequency}. Standard message and data rates may apply. For HELP, text ${config.phone}. Text STOP to unsubscribe.`;
};
