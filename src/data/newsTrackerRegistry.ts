import { universityStudentDeclarationsTracker } from "./universityStudentDeclarationsTracker";
import { choHeeDaeImpeachmentTracker } from "./choHeeDaeImpeachmentTracker";
import { citizenParticipationBillTracker } from "./citizenParticipationBillTracker";
import { democracyMeritBillTracker } from "./democracyMeritBillTracker";
import { socialEconomyFrameworkLawTracker } from "./socialEconomyFrameworkLawTracker";
import { koreaUsIntelligenceTracker } from "./koreaUsIntelligenceTracker";
import { bankingPrivacyTracker } from "./bankingPrivacyTracker";
import {
  getPublicInterestWatchCase as getBasePublicInterestWatchCase,
  newsTrackerCases as baseNewsTrackerCases,
  publicInterestWatchCases as basePublicInterestWatchCases,
} from "./publicInterestWatch";
import { olympicParkElectionProtestTracker } from "./olympicParkElectionProtestTracker";
import { publicInstitutionReformTracker } from "./publicInstitutionReformTracker";
import { supremeCourtRenominationTracker } from "./supremeCourtRenominationTracker";
import { northKoreanPowsProtectionTracker } from "./northKoreanPowsProtectionTracker";
import { dmzMineBlastTracker } from "./dmzMineBlastTracker";
import { franceProtestsTracker } from "./franceProtestsTracker";

export const publicInterestWatchCases = [
  universityStudentDeclarationsTracker,
  choHeeDaeImpeachmentTracker,
  democracyMeritBillTracker,
  citizenParticipationBillTracker,
  socialEconomyFrameworkLawTracker,
  franceProtestsTracker,
  koreaUsIntelligenceTracker,
  bankingPrivacyTracker,
  dmzMineBlastTracker,
  northKoreanPowsProtectionTracker,
  supremeCourtRenominationTracker,
  publicInstitutionReformTracker,
  olympicParkElectionProtestTracker,
  ...basePublicInterestWatchCases,
];

export const newsTrackerCases = [
  universityStudentDeclarationsTracker,
  choHeeDaeImpeachmentTracker,
  democracyMeritBillTracker,
  citizenParticipationBillTracker,
  socialEconomyFrameworkLawTracker,
  franceProtestsTracker,
  koreaUsIntelligenceTracker,
  bankingPrivacyTracker,
  dmzMineBlastTracker,
  northKoreanPowsProtectionTracker,
  supremeCourtRenominationTracker,
  publicInstitutionReformTracker,
  olympicParkElectionProtestTracker,
  ...baseNewsTrackerCases,
];

export function getPublicInterestWatchCase(slug: string) {
  if (slug === universityStudentDeclarationsTracker.slug) return universityStudentDeclarationsTracker;
  if (slug === choHeeDaeImpeachmentTracker.slug) return choHeeDaeImpeachmentTracker;
  if (slug === democracyMeritBillTracker.slug) return democracyMeritBillTracker;
  if (slug === citizenParticipationBillTracker.slug) return citizenParticipationBillTracker;
  if (slug === socialEconomyFrameworkLawTracker.slug) return socialEconomyFrameworkLawTracker;
  if (slug === franceProtestsTracker.slug) return franceProtestsTracker;
  if (slug === koreaUsIntelligenceTracker.slug) return koreaUsIntelligenceTracker;
  if (slug === bankingPrivacyTracker.slug) return bankingPrivacyTracker;
  if (slug === dmzMineBlastTracker.slug) return dmzMineBlastTracker;
  if (slug === northKoreanPowsProtectionTracker.slug) {
    return northKoreanPowsProtectionTracker;
  }
  if (slug === supremeCourtRenominationTracker.slug) {
    return supremeCourtRenominationTracker;
  }

  if (slug === publicInstitutionReformTracker.slug) {
    return publicInstitutionReformTracker;
  }

  if (slug === olympicParkElectionProtestTracker.slug) {
    return olympicParkElectionProtestTracker;
  }

  return getBasePublicInterestWatchCase(slug);
}
