import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'TypeScript + Preact',
    description: (
      <>
        Write regular <code>.tsx</code> components with autocomplete and type
        checking. Papacore converts your imports and exports to Datacore&apos;s{' '}
        <code>dc.require</code> notation.
      </>
    ),
  },
  {
    title: 'Live in your vault',
    description: (
      <>
        <code>papacore dev</code> rebuilds on every save, copies the result to
        your vault and reloads Datacore through the Obsidian CLI.
      </>
    ),
  },
  {
    title: 'Tailwind CSS 4',
    description: (
      <>
        Style with utility classes. Papacore bundles them into a{' '}
        <code>papacore</code> CSS snippet and generates theme color scales with{' '}
        <code>papacore theme set-color</code>.
      </>
    ),
  },
];

function Feature({title, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
