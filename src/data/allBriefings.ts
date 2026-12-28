import { paperCartonBriefing } from "./paperCartonBriefing";
import { telemedicineBriefing } from "./telemedicineBriefing";
import { government24AiBriefing } from "./government24AiBriefing";
import { livelihoodCreditBriefing } from "./livelihoodCreditBriefing";
import { ticketScalpingBriefing } from "./ticketScalpingBriefing";
import { presidentialTrialsBriefing } from "./presidentialTrialsBriefing";
import { politicalSatireBriefing } from "./politicalSatireBriefing";
import { judicialIndependence } from "./judicialIndependence";
import { foreignPaymentsDecember } from "./foreignPaymentsDecember";
import { sportsDealersDecember } from "./sportsDealersDecember";
import { shenzhenBriefing } from "./shenzhenBriefing";
import { pensionRebalancing } from "./pensionRebalancing";
import { stormNovember } from "./dailyStorm2026";
import { pointsNovember } from "./dailyPoints2026";
import { erdoganizationBriefing2026 } from "./erdoganizationBriefing2026";
import { retirementReserve2026 } from "./retirementReserve2026";
import { olympicInspectionBriefing } from "./olympicInspectionBriefing";
import { youthRentCredit2026 } from "./youthRentCredit2026";
import { europeProtestsBriefing2026 } from "./europeProtestsBriefing2026";
import { healthInsuranceFundingBriefing } from "./healthInsuranceFundingBriefing";
import { teenAiUseExplainer } from "./teenAiUseExplainer";
import { toyDonationBriefing } from "./toyDonationBriefing";
import { hotelPlatformBriefing } from "./hotelPlatformBriefing";
import { leverageEtfBriefing } from "./leverageEtfBriefing";
import { procurementTaxWatchNotice } from "./procurementTaxWatchNotice";
import { policyFundRiskBriefing } from "./policyFundRiskBriefing";
import { ktrCampaign } from "./ktrCampaign";
import { taxWatchCase, civicNotice } from "./civicHubArticles";
import { pensionReciprocityBriefing } from "./pensionReciprocityBriefing";
import { realEstateSupervisorCitizenFreedomBriefing } from "./realEstateSupervisorCitizenFreedomBriefing";
import { briefings, type Briefing } from "./briefings";
import { gyeonggiBriefingDisplay } from "./gyeonggiBriefingDisplay";
import { nationalBudgetBriefing } from "./nationalBudgetBriefing";
import { publicBroadcastingBriefing } from "./publicBroadcastingBriefing";
import { publicInterestTravelBriefing } from "./publicInterestTravelBriefing";
import { socialEconomyBriefing } from "./socialEconomyBriefing";
import { socialEconomyFairnessBriefing } from "./socialEconomyFairnessBriefing";
import { hearingAccountabilityBriefing } from "./hearingAccountabilityBriefing";
import { partyDissolutionBriefing } from "./partyDissolutionBriefing";
import { yeosuIslandExpoBriefing } from "./yeosuIslandExpoBriefing";
import { futureResponseFundBriefing } from "./futureResponseFundBriefing";
import { socialSolidarityEconomyLawBriefing } from "./socialSolidarityEconomyLawBriefing";
import { activistFundingPressureBriefing } from "./activistFundingPressureBriefing";
import { hospitalInheritanceTaxBriefing } from "./hospitalInheritanceTaxBriefing";
import { skHynixAiHackathonBriefing } from "./skHynixAiHackathonBriefing";
import { seojinSchoolNeighborsBriefing } from "./seojinSchoolNeighborsBriefing";
import { northKoreanPowsSouthKoreaBriefing } from "./northKoreanPowsSouthKoreaBriefing";
import { platformAdvertisingBriefing } from "./platformAdvertisingBriefing";
import { inheritanceTaxFrozenThresholdBriefing } from "./inheritanceTaxFrozenThresholdBriefing";
import { incomeTaxFamilyDeductionBriefing } from "./incomeTaxFamilyDeductionBriefing";
import { realEstateSupervisorExplainer } from "./realEstateSupervisorExplainer";
import { monthlyRentCreditExplainer } from "./monthlyRentCreditExplainer";
import { farmlandRetirementBriefing } from "./farmlandRetirementBriefing";

const allBriefings: Briefing[] = [paperCartonBriefing, telemedicineBriefing, government24AiBriefing, livelihoodCreditBriefing, ticketScalpingBriefing, presidentialTrialsBriefing, politicalSatireBriefing, judicialIndependence, foreignPaymentsDecember, sportsDealersDecember, erdoganizationBriefing2026, europeProtestsBriefing2026, healthInsuranceFundingBriefing, teenAiUseExplainer, toyDonationBriefing, hotelPlatformBriefing, leverageEtfBriefing, procurementTaxWatchNotice, policyFundRiskBriefing, ktrCampaign, taxWatchCase, civicNotice, pensionReciprocityBriefing, realEstateSupervisorCitizenFreedomBriefing, farmlandRetirementBriefing, realEstateSupervisorExplainer, monthlyRentCreditExplainer, incomeTaxFamilyDeductionBriefing, inheritanceTaxFrozenThresholdBriefing, platformAdvertisingBriefing, northKoreanPowsSouthKoreaBriefing, seojinSchoolNeighborsBriefing, skHynixAiHackathonBriefing, hospitalInheritanceTaxBriefing, activistFundingPressureBriefing, socialSolidarityEconomyLawBriefing, futureResponseFundBriefing, partyDissolutionBriefing, yeosuIslandExpoBriefing, hearingAccountabilityBriefing, socialEconomyFairnessBriefing, socialEconomyBriefing, publicInterestTravelBriefing, publicBroadcastingBriefing, nationalBudgetBriefing, gyeonggiBriefingDisplay, ...briefings];

allBriefings.unshift(shenzhenBriefing, pensionRebalancing, stormNovember, pointsNovember, retirementReserve2026, youthRentCredit2026, olympicInspectionBriefing);

export const getAllBriefingsNewestFirst = () => [...allBriefings].sort((a, b) => {
  const dateOrder = b.date.localeCompare(a.date);
  return dateOrder || (b.issueNumber ?? -1) - (a.issueNumber ?? -1);
});

export const getAllBriefing = (slug: string) => allBriefings.find((briefing) => briefing.slug === slug);

export const getAllLatestBriefing = () => getAllBriefingsNewestFirst()[0];
