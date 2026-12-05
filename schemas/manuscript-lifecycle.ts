export type EditorialStatus =
  | "Awaiting Initial Check"
  | "Under Review"
  | "Minor Revision"
  | "Major Revision"
  | "Revision Under Evaluation"
  | "Accepted"
  | "Rejected";

export type ReviewRecommendation =
  | "Accept"
  | "Minor Revision"
  | "Major Revision"
  | "Reject";

export interface RevisionHistoryEntry {
  timestamp: string; // ISO 8601 UTC
  type: "initial_revision" | "follow_up_correction";
  manuscriptFileName: string;
  rebuttalFileName?: string;
  supplementaryFormName?: string;
  clarificationNote?: string;
}

export interface PeerReviewScorecard {
  reviewRound: 1 | 2 | 3;
  reviewerTag: string; // Anonymized identifier (e.g., "Reviewer #1")
  recommendation: ReviewRecommendation;
  scores: {
    novelty: number;
    methodology: number;
    clarity: number;
    significance: number;
  };
  commentsForAuthors: string;
  confidentialCommentsForEditor?: string;
  submittedAt: string;
}

export interface ManuscriptDossier {
  manuscriptId: string;
  title: string;
  articleType: string;
  status: EditorialStatus;
  license: "CC BY 4.0";
  submittedAt: string;
  revisionHistory: RevisionHistoryEntry[];
  evaluations: PeerReviewScorecard[];
}
