import type { CSSProperties, JSX } from 'react';
import styles from './index.module.css'

interface AuroraHeaderProps {
    /**
     * Heading levels (h1-h6) form a document outline that screen readers use to
     * navigate a page, similar to a table of contents. "Skipping" a level means
     * jumping straight from h1 to h3 with no h2 in between — screen reader users
     * moving through headings hit a confusing gap, as if a section vanished.
     * You are responsible for choosing a headerType that stays sequential with
     * the rest of the page; this component has no visibility into surrounding
     * headings and cannot enforce it.
     */
    headerType?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
    headerString: string,
    colors?: string[]
}

function AuroraHeader({
    headerType = "h1",
    headerString,
    colors
}: AuroraHeaderProps) {
    const Tag = headerType.trim().toLocaleLowerCase() as keyof JSX.IntrinsicElements
    // Repeat the first color at the end so the flow animation loops without a visible seam.
    const seamlessColors = colors && colors.length > 0
        ? (colors[0] !== colors[colors.length - 1] ? [...colors, colors[0]] : colors)
        : undefined;
    const style = seamlessColors
        ? ({ '--aurora-colors': seamlessColors.join(', ') } as CSSProperties)
        : undefined;

    return (
       <Tag
            className={styles['aurora-header']}
            data-text={headerString}
            style={style}
        >
        {headerString}
       </Tag>
    );
}

export default AuroraHeader;