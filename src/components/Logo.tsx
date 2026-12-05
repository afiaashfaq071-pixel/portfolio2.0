import { cn } from '../lib/cn';

/**
 * The AK monogram, traced from the supplied logo reference (vector, so it stays crisp at any size).
 * `MARK_PATH` lives in a 1157.7 x 534 box; the rounded badge scales it into a 512 circle.
 */
const MARK_PATH =
  'M524.3 344.7 L539.7 364.7 L652.3 500.0 L783.3 500.0 L763.3 474.7 L615.3 298.3Z M638.3 288.3 L852.7 500.0 L1006.3 499.7 L928.7 432.3 L771.0 292.7 L787.0 278.0 L927.7 162.0 L927.7 161.0 L862.7 182.3 L793.3 210.3 L717.3 246.3Z M1157.7 95.0 L1126.3 93.0 L1077.3 94.3 L1036.0 98.7 L994.3 105.3 L939.7 117.3 L903.0 127.3 L831.0 150.3 L779.3 169.3 L688.7 207.3 L534.0 279.3 L421.3 335.3 L256.0 422.3 L199.7 450.3 L103.7 493.3 L62.7 510.3 L0.0 534.0 L20.3 531.0 L48.7 525.0 L108.3 509.0 L159.0 492.0 L223.0 466.3 L290.7 435.0 L340.7 410.0 L496.0 329.0 L632.3 261.0 L758.0 203.0 L844.3 168.0 L922.7 141.0 L968.7 127.3 L1005.0 118.0 L1051.7 108.0 L1081.3 103.0 L1120.0 98.0Z M665.7 192.0 L667.0 192.7 L731.7 162.0 L888.3 85.3 L666.3 85.3Z M578.3 237.3 L502.3 151.7 L428.0 70.0 L426.7 70.0 L237.3 273.7 L26.0 497.0 L225.7 414.7 L427.0 199.7 L433.0 205.0 L496.0 278.3 L500.3 277.0Z M1019.7 0.3 L1004.3 5.3 L996.7 10.7 L991.0 16.3 L987.0 22.3 L983.7 30.3 L982.0 39.7 L982.7 48.7 L985.7 57.7 L989.7 64.3 L1001.3 75.0 L1009.7 79.0 L1017.0 81.0 L1030.0 81.7 L1036.7 80.7 L1051.0 74.7 L1062.0 65.0 L1066.0 59.0 L1069.3 51.0 L1070.7 43.7 L1070.3 34.7 L1068.0 26.7 L1064.3 19.7 L1052.0 7.3 L1046.0 4.0 L1035.3 0.7Z';

type LogoVariant = 'teal' | 'dark' | 'light';

const COLOURS: Record<LogoVariant, { bg: string; fg: string }> = {
  teal: { bg: '#27A390', fg: '#FFFFFF' },
  dark: { bg: '#0B1211', fg: '#EFEAE9' },
  light: { bg: '#EFEAE9', fg: '#000000' },
};

interface LogoProps {
  className?: string;
  variant?: LogoVariant;
  /** Set when the logo sits next to the written name, so screen readers do not hear it twice. */
  decorative?: boolean;
}

/** The rounded AK badge: the monogram, unchanged, inside a circle. */
export function Logo({ className, variant = 'teal', decorative = false }: LogoProps) {
  const { bg, fg } = COLOURS[variant];

  return (
    <svg
      viewBox="0 0 512 512"
      className={cn('shrink-0', className)}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': 'AK logo' })}
    >
      <circle cx="256" cy="256" r="256" fill={bg} />
      <path
        fill={fg}
        fillRule="evenodd"
        transform="translate(102.4 185.15) scale(0.26535)"
        d={MARK_PATH}
      />
    </svg>
  );
}
