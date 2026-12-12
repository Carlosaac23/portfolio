import MarcusAurelius from './marcus-aurelius.js';

export default function Main() {
  return (
    <section class='intro' aria-labelledby='name'>
      <MarcusAurelius />
      <div class='intro-copy'>
        <p class='place'>Colombia</p>
        <h1 id='name'>Carlos Acosta</h1>
        <p class='bio'>
          I&apos;m a self-taught developer based in Colombia. I build full-stack tools and study
          engineering, with a growing focus on AI.
        </p>
        <a href='/projects'>View selected projects →</a>
      </div>
    </section>
  );
}
