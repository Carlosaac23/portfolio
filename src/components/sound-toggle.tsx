export default function SoundToggle() {
  return (
    <div class='sound'>
      <audio class='ambience' preload='none' loop hidden>
        <source src='/static/audio/ambience.ogg' type='audio/ogg' />
        <source src='/static/audio/ambience.mp3' type='audio/mpeg' />
      </audio>
      <button
        type='button'
        class='sound-toggle'
        aria-pressed='false'
        aria-label='Play ambient sound'
      >
        <svg class='icon' viewBox='0 0 24 24' aria-hidden='true'>
          <path d='M11 5 6 9H3v6h3l5 4V5Z' />
          <path class='waves' d='M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12' />
          <path class='cross' d='m16 9 4 6M20 9l-4 6' />
        </svg>
      </button>
    </div>
  );
}
