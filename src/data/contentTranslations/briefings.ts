import { paperCartonEnglish } from "../paperCartonBriefing";
import { telemedicineEnglish } from "../telemedicineBriefing";
import { government24AiEnglish } from "../government24AiBriefing";
import { livelihoodCreditEnglish } from "../livelihoodCreditBriefing";
import { ticketScalpingEnglish } from "../ticketScalpingBriefing";
import { presidentialTrialsEnglish } from "../presidentialTrialsBriefing";
import { politicalSatireEnglish } from "../politicalSatireBriefing";
import { judicialIndependenceEnglish } from "../judicialIndependence";
import { foreignPaymentsDecemberEnglish } from "../foreignPaymentsDecember";
import { sportsDealersDecemberEnglish } from "../sportsDealersDecember";
import { shenzhenBriefing, shenzhenEnglish } from "../shenzhenBriefing";
import { pensionRebalancingEnglish } from "../pensionRebalancing";
import { stormNovemberTranslation } from "../dailyStorm2026";
import { pointsNovemberTranslation } from "../dailyPoints2026";
import { erdoganizationBriefingTranslation2026 } from "../erdoganizationBriefing2026";
import { retirementReserveTranslation } from "../retirementReserve2026";
import { olympicInspectionTranslation } from "../olympicInspectionBriefing";
import { europeProtestsBriefingTranslation2026 } from "./europeProtestsBriefing2026";
import { healthInsuranceFundingTranslation } from "./briefingHealthInsuranceFunding";
import { incheonStabbingTranslation } from "./incheonStabbingBriefing";
import { teenAiUseExplainerTranslation } from "./teenAiUseExplainer";
import { toyDonationTranslation } from "../toyDonationBriefing";
import { hotelPlatformTranslation } from "../hotelPlatformBriefing";
import { leverageEtfTranslation } from "../leverageEtfBriefing";
import { procurementTaxWatchNoticeTranslation, procurementTaxWatchNoticeSlug } from "../procurementTaxWatchNotice";
import { policyFundRiskTranslation } from "../policyFundRiskBriefing";
import { ktrCampaignTranslation } from "./ktrCampaign";
import { civicHubTranslations } from "../civicHubArticles";
import { pensionReciprocityTranslation } from "./briefingPensionReciprocity";
import { realEstateSupervisorCitizenFreedomTranslation } from "./briefingRealEstateSupervisorCitizenFreedom";
import type { BriefingTranslation } from "./types";
import { briefingTranslations as legacyBriefingTranslations } from "./briefingsLegacy";
import { socialEconomyFairnessTranslation } from "./briefing09";
import { hearingAccountabilityTranslation } from "./briefing10";
import { partyDissolutionTranslation } from "./briefing11";
import { futureResponseFundTranslation } from "./briefing12";
import { socialSolidarityEconomyLawTranslation } from "./briefing13";
import { yeosuIslandExpoBriefingTranslation } from "./briefingYeosuIslandExpo";
import { activistFundingPressureTranslation } from "./briefing14";
import { hospitalInheritanceTaxTranslation } from "./briefingHospitalInheritanceTax";
import { skHynixAiHackathonTranslation } from "./briefingSkHynixAiHackathon";
import { seojinSchoolNeighborsTranslation } from "./briefingSeojinSchoolNeighbors";
import { northKoreanPowsTranslation } from "./briefingNorthKoreanPows";
import { platformAdvertisingTranslation } from "./briefingPlatformAdvertising";
import { inheritanceTaxFrozenThresholdTranslation } from "./briefingInheritanceTaxFrozenThreshold";
import { incomeTaxFamilyDeductionTranslation } from "./briefingIncomeTaxFamilyDeduction";
import { realEstateSupervisorExplainerTranslation } from "./briefingRealEstateSupervisor";
import { monthlyRentCreditExplainerTranslation } from "./briefingMonthlyRentCredit";
import { youthRentCredit2026Translation } from "./youthRentCredit2026";
import { farmlandRetirementTranslation } from "./briefingFarmlandRetirement";

export const briefingTranslations: Record<string, BriefingTranslation> = {
  "paper-carton-separate-recycling-2027": paperCartonEnglish,
  "telemedicine-patient-guide-2026": telemedicineEnglish,
  "government24-ai-secretary-citizen-guide-2026": government24AiEnglish,
  "livelihood-credit-loan-not-grant-2026": livelihoodCreditEnglish,
  "ticket-scalping-rules-reporting-2026": ticketScalpingEnglish,
  "presidential-trials-withdrawal-of-charges": presidentialTrialsEnglish,
  "political-satire-and-online-ridicule-bill": politicalSatireEnglish,
  "judicial-independence-and-impeachment": judicialIndependenceEnglish,
  "foreign-exchange-payments-december-2026": foreignPaymentsDecemberEnglish,
  "sports-goods-dealer-contract-renewal-2026": sportsDealersDecemberEnglish,
  [shenzhenBriefing.slug]: shenzhenEnglish,
  "pension-fund-politics-rebalancing-2026": pensionRebalancingEnglish,
  "card-points-cash-local-currency-2026": pointsNovemberTranslation,
  "winter-disaster-insurance-tenants-shops-2026": stormNovemberTranslation,
  "lee-erdoganization-state-power-civic-briefing-2026": erdoganizationBriefingTranslation2026,
  "retirement-pay-external-reserve-worker-small-business-2026": retirementReserveTranslation,
  "olympic-park-ballot-inspection-civic-briefing": olympicInspectionTranslation,
  "why-protests-spread-across-europe-october-2026": europeProtestsBriefingTranslation2026,
  "health-insurance-state-support-144-percent-citizen-cost-2026": healthInsuranceFundingTranslation,
  "incheon-stabbing-warning-signals-civic-briefing-2026": incheonStabbingTranslation,
  "teen-ai-use-bill-2221842-explained": teenAiUseExplainerTranslation,
  "toy-donation-corporate-citizenship-2026": toyDonationTranslation,
  "wise-civic-life-hotel-platform-reservation-disputes-2026": hotelPlatformTranslation,
  [procurementTaxWatchNoticeSlug]: procurementTaxWatchNoticeTranslation,
  "leveraged-etfs-government-signals-citizen-losses-2026": leverageEtfTranslation,
  "government-policy-funds-risk-and-taxpayer-cost-2026": policyFundRiskTranslation,
  "korean-civic-tax-watch-movement-ktr": ktrCampaignTranslation,
  ...civicHubTranslations,
  "foreign-pension-birth-credit-reciprocity-fairness-2026": pensionReciprocityTranslation,
  "real-estate-supervisor-citizen-freedom-property-rights": realEstateSupervisorCitizenFreedomTranslation,
  "farmland-census-elderly-farmers-retirement": farmlandRetirementTranslation,
  "real-estate-supervisor-bill-2221573-explained": realEstateSupervisorExplainerTranslation,
  "monthly-rent-tax-credit-2026-bills-explained": monthlyRentCreditExplainerTranslation,
  "youth-rent-tax-credit-20-percent-bill-2222071": youthRentCredit2026Translation,
  "income-tax-family-deduction-2026-proposals": incomeTaxFamilyDeductionTranslation,
  "inheritance-tax-frozen-allowance-middle-class": inheritanceTaxFrozenThresholdTranslation,
  "platform-advertising-cost-small-merchants": platformAdvertisingTranslation,
  "north-korean-pows-south-korea-zelensky-un": northKoreanPowsTranslation,
  "seojin-school-neighbors-civic-solidarity": seojinSchoolNeighborsTranslation,
  "sk-hynix-ai-hackathon-skills-first-hiring": skHynixAiHackathonTranslation,
  "hospital-inheritance-tax-maternity-care": hospitalInheritanceTaxTranslation,
  "activist-support-political-pressure": activistFundingPressureTranslation,
  "social-solidarity-economy-law-conservative-silence": socialSolidarityEconomyLawTranslation,
  "future-response-fund-public-money": futureResponseFundTranslation,
  "can-half-the-nation-be-dissolved": partyDissolutionTranslation,
  "yeosu-world-island-expo": yeosuIslandExpoBriefingTranslation,
  "confirmation-hearings-zero-witnesses": hearingAccountabilityTranslation,
  "social-economy-fair-competition": socialEconomyFairnessTranslation,
  ...legacyBriefingTranslations,
};
