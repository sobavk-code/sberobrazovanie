export const YMGoalNames = {
  SEND_REQUEST: "sberedu_landing_send_request",
  CLICK_BLOCK: "sberedu_click_block",
  CLICK_CONTACT_US: "sberedu_click_contact_us",
  CLICK_EXPLORE_MORE: "sberedu_click_explore_more",
  CLICK_ASIST_FORM: "sberedu_click_assistant_form",
  CLICK_PROF_FORM: "sberedu_click_prof_form",
  CLICK_SBERCLASS_FORM: "sberedu_click_sberclass_form",
} as const;

export type YMGoalNamesEnum = (typeof YMGoalNames)[keyof typeof YMGoalNames];
