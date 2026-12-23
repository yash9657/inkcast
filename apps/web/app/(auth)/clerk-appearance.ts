import type { SignIn } from '@clerk/nextjs';
import type { ComponentProps } from 'react';

/** Type only, so this file never loads the SDK on a deployment without accounts. */
export type ClerkAppearance = NonNullable<ComponentProps<typeof SignIn>['appearance']>;

/* `&&` doubles the class, because Clerk sets borders and rings with extra specificity. */
const OUTLINED = { border: '1px solid var(--input)', boxShadow: 'none' };
const FOCUS = { outline: '3px solid var(--ring)', outlineOffset: '2px', boxShadow: 'none' };

/**
 * Clerk's widget, set in the public site's tokens (`app/site.css`). It sits straight on
 * the page: no card, because the page already gives it a column of its own.
 *
 * The rules are style objects and not class names. Clerk injects unlayered styles, which
 * beat every Tailwind utility in this app, so classes passed here do nothing.
 *
 * Clerk's footer ("Secured by Clerk", the development banner) stays. Hiding the badge is
 * against Clerk's free-tier terms, and the banner is the one visible signal that a
 * deployment points at a test instance.
 */
export const CLERK_APPEARANCE: ClerkAppearance = {
  variables: {
    colorPrimary: 'var(--primary)',
    colorPrimaryForeground: 'var(--primary-foreground)',
    colorBackground: 'var(--background)',
    colorForeground: 'var(--foreground)',
    colorMutedForeground: 'var(--muted-foreground)',
    colorInput: 'var(--background)',
    colorInputForeground: 'var(--foreground)',
    colorNeutral: 'var(--foreground)',
    colorBorder: 'var(--input)',
    colorRing: 'var(--ring)',
    colorDanger: 'var(--destructive)',
    colorSuccess: 'var(--success)',
    colorWarning: 'var(--warning)',
    borderRadius: 'var(--radius-md)',
    fontFamily: 'var(--font-sans)',
    fontFamilyButtons: 'var(--font-sans)',
    fontSize: '1rem',
  },
  elements: {
    rootBox: { width: '100%', maxWidth: '27rem' },
    cardBox: {
      width: '100%',
      maxWidth: 'none',
      border: 'none',
      borderRadius: 0,
      boxShadow: 'none',
      overflow: 'visible',
    },
    card: {
      padding: '3px',
      border: 'none',
      borderRadius: 0,
      boxShadow: 'none',
      background: 'none',
      textAlign: 'left',
    },
    headerTitle: {
      fontFamily: 'var(--font-display)',
      fontSize: '1.625rem',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      textAlign: 'left',
    },
    headerSubtitle: { fontSize: '1rem', textAlign: 'left' },
    formFieldLabel: { fontSize: '1rem', fontWeight: 700 },
    formFieldInput: {
      minHeight: '3rem',
      fontSize: '1.0625rem',
      '&&': OUTLINED,
      '&&[aria-invalid="true"]': { borderColor: 'var(--destructive)' },
      '&&:focus': FOCUS,
    },
    formFieldAction: { fontSize: '1rem' },
    formFieldErrorText: { fontSize: '1rem' },
    identityPreview: { justifyContent: 'flex-start' },
    formButtonPrimary: {
      minHeight: '3.25rem',
      border: 'none',
      boxShadow: 'none',
      fontSize: '1.125rem',
      fontWeight: 700,
      textTransform: 'none',
      '&::after': { display: 'none' },
      '&&:focus-visible': FOCUS,
    },
    socialButtonsBlockButton: {
      minHeight: '3rem',
      color: 'var(--foreground)',
      '&&': OUTLINED,
      '&&:focus-visible': FOCUS,
    },
    socialButtonsBlockButtonText: {
      fontSize: '1rem',
      fontWeight: 700,
      color: 'var(--foreground)',
    },
    socialButtonsIconButton: {
      minHeight: '3rem',
      '&&': OUTLINED,
      '&&:focus-visible': FOCUS,
    },
    footer: { background: 'none' },
    footerAction: { '&&': { alignSelf: 'flex-start', margin: 0, padding: '1rem 3px' } },
    footerActionText: { fontSize: '1rem' },
    footerActionLink: {
      fontSize: '1rem',
      fontWeight: 700,
      color: 'var(--foreground)',
      textDecoration: 'underline',
      textUnderlineOffset: '0.2em',
    },
  },
};
