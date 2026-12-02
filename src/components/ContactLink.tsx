import { useEffect, useState, type ReactNode } from 'react';

/*
 * Contact details are stored reversed and base64-encoded, so neither the
 * pre-rendered HTML nor the JS bundle contains them in readable form. They are
 * only decoded in the visitor's browser, after the page has loaded.
 * To change one: btoa([...'new@value.com'].reverse().join(''))
 */
const CONTACTS = {
  email: { scheme: 'mailto:', encoded: 'bW9jLmtjYWxiLWxlYWhjaW1AbGVhaGNpbQ==' },
  phone: { scheme: 'tel:', encoded: 'MzYzNS0zNDMtNjIy' },
} as const;

const decode = (encoded: string) => [...atob(encoded)].reverse().join('');

type ContactLinkProps = {
  type: keyof typeof CONTACTS;
  /**
   * Link text. When omitted, the decoded address/number itself is shown.
   */
  children?: ReactNode;
  /**
   * Shown until the value is revealed. With `revealOnClick`, the value stays
   * hidden until the visitor clicks; otherwise it appears once the page loads.
   */
  placeholder: ReactNode;
  revealOnClick?: boolean;
  className?: string;
};

const ContactLink = ({ type, children, placeholder, revealOnClick = false, className }: ContactLinkProps) => {
  const [value, setValue] = useState<string | null>(null);
  const { scheme, encoded } = CONTACTS[type];

  useEffect(() => {
    if (!revealOnClick) setValue(decode(encoded));
  }, [encoded, revealOnClick]);

  if (value === null) {
    // Nothing usable for a scraper: no href, no address in the markup.
    return revealOnClick ? (
      <button type="button" className={`underline ${className ?? ''}`} onClick={() => setValue(decode(encoded))}>
        {placeholder}
      </button>
    ) : (
      <span className={className}>{children ?? placeholder}</span>
    );
  }

  return (
    <a href={`${scheme}${value}`} className={className}>
      {children ?? value}
    </a>
  );
};

export default ContactLink;
