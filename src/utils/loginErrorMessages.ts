import { TFunction } from 'i18next';

export const mapLoginErrorToMessage = (error: unknown, t: TFunction<'translation', undefined>): string => {
  const statusCode = (error as { status?: number })?.status;

  switch (statusCode) {
    case 400:
      return t('error_400');

    case 401:
      return t('error_401');

    case 403:
      return t('error_403');

    case 404:
      return t('error_404');

    case 429:
      return t('error_429');

    case 500:
      return t('error_500');

    case 502:
    case 503:
    case 504:
      return t('error_503');

    default:
      return t('error_default');
  }
};
