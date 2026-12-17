export const TYPEFORM_FORM_ID = "D4JyowCQ"
export const TYPEFORM_SUBMIT_CALLBACK = "drTypeformSubmit"

// Spread onto the element that opens the Typeform popup.
export const typeformPopupAttributes = {
  "data-tf-popup": TYPEFORM_FORM_ID,
  "data-tf-size": "60",
  "data-tf-on-submit": TYPEFORM_SUBMIT_CALLBACK,
  "data-tf-transitive-search-params":
    "utm_source,utm_medium,utm_campaign,utm_content,utm_term,gclid,fbclid",
}
