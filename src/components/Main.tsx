import { Footer } from './Footer';
import { Header } from './Header';
import { TypeWriter } from './TypeWriter/TypeWriter';

import styles from './Main.module.css';

export const Main = () => {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.content}>
        <h1 className={styles.title}>Hi, I am Simon</h1>
        <TypeWriter
          data={[
            'App & Website Developer',
            'Tekkie',
            'Fan of filter coffee',
            'Photographer',
            'Traveller',
            'Scooter driver',
            'Sportsman',
            'Beer Lover',
            '... and happy',
          ]}
        />
      </main>
      <Footer />
    </div>
  );
};
