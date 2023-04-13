export const setToolbarAcordingToId = (text: string) => {
  switch (text) {
    case 'licenseToolbar':
      return 'licenseToolbar';
    case 'publicationModelToolbar':
      return 'publicationModelToolbar';
    case 'termsToolbar':
      return 'termsToolbar';
    case 'endingTermsToolbar':
      return 'endingTermsToolbar';
    default:
      return 'toolbar';
  }
};
