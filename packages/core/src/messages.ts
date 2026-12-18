export const messages = Object.freeze({
  disallowPrefix: (featureName: string) => {
    return `${featureName} with vendor prefix is not allowed by the linter configuration.`;
  },
  featureIsNotInCompatData: (featureId: string) => {
    return `No information was found for "${featureId}" feature. Please report the issue at the following URL: https://github.com/3846masa/css-browser-compat/issues/new`;
  },
  partiallySupported: (featureId: string, featureName: string, targets: string, notes: string, mdnUrl: string) => {
    const noteText = notes ? ` ${notes}` : '';
    const urlText = mdnUrl ? ` See ${mdnUrl}.` : '';
    return `${featureName} is partially supported in ${targets}.${noteText}${urlText} (featureId: ${featureId})`;
  },
  rejected: (featureId: string, featureName: string, targets: string, mdnUrl: string) => {
    if (mdnUrl) {
      return `${featureName} is not supported in ${targets}. See ${mdnUrl}. (featureId: ${featureId})`;
    }
    return `${featureName} is not supported in ${targets}. (featureId: ${featureId})`;
  },
});
