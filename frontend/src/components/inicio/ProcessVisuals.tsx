import type { CSSProperties, ReactNode } from 'react';
import styles from './ProcessVisuals.module.css';

type VisualProps = {
  /** Numbers are pixels. Strings accept CSS lengths such as '4rem'. */
  size?: number | string;
};

type VisualStyle = CSSProperties & { '--visual-size': string };

function VisualFrame({
  size = 64,
  drawingClass,
  children,
}: VisualProps & { drawingClass: string; children: ReactNode }) {
  const style: VisualStyle = {
    '--visual-size': typeof size === 'number' ? `${size}px` : size,
  };

  return (
    <div aria-hidden="true" className={styles.frame} style={style}>
      <div className={`${styles.drawing} ${drawingClass}`}>{children}</div>
    </div>
  );
}

export function RequirementsVisual({ size }: VisualProps) {
  return (
    <VisualFrame size={size} drawingClass={styles.requirements}>
      <div className={styles.requirementRow} />
      <div className={styles.requirementRow} />
      <div className={styles.requirementRow} />
    </VisualFrame>
  );
}

export function ModelingVisual({ size }: VisualProps) {
  return (
    <VisualFrame size={size} drawingClass={styles.modeling}>
      <div className={`${styles.modelNode} ${styles.modelRoot}`} />
      <div className={styles.modelBranch} />
      <div className={`${styles.modelNode} ${styles.modelStart}`} />
      <div className={`${styles.modelNode} ${styles.modelEnd}`} />
    </VisualFrame>
  );
}

export function BuildCiVisual({ size }: VisualProps) {
  return (
    <VisualFrame size={size} drawingClass={styles.pipeline}>
      <div className={styles.pipelineNode} />
      <div className={styles.pipelineLink} />
      <div className={styles.pipelineNode} />
      <div className={styles.pipelineLink} />
      <div className={`${styles.pipelineNode} ${styles.pipelinePassed}`} />
    </VisualFrame>
  );
}

export function DeployVisual({ size }: VisualProps) {
  return (
    <VisualFrame size={size} drawingClass={styles.deploy}>
      <div className={styles.parcel} />
      <div className={styles.deployArrow} />
    </VisualFrame>
  );
}
