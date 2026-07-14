document.addEventListener('DOMContentLoaded', function () {
    const playButtons = document.querySelectorAll('.play-btn');
    const audios = document.querySelectorAll('audio');
    const searchInput = document.getElementById('search-input');
    const audioBlocks = document.querySelectorAll('.audio-block');
  
    let currentAudio = null;
    let currentButton = null;
  
    playButtons.forEach((button, index) => {
      const icon = button.querySelector('.btn-icon');
      button.addEventListener('click', function () {
        const audio = audios[index];
  
        if (currentAudio && currentAudio !== audio) {
          currentAudio.pause();
          if (currentButton) {
            currentButton.querySelector('.btn-icon').src = 'play.png';
          }
        }
  
        if (audio.paused) {
          audio.play();
          icon.src = 'pause.png';
          currentAudio = audio;
          currentButton = button;
        } else {
          audio.pause();
          icon.src = 'play.png';
          currentAudio = null;
          currentButton = null;
        }
      });
  
      // When the audio ends, reset the icon
      audios[index].addEventListener('ended', () => {
        icon.src = 'play.png';
        currentAudio = null;
        currentButton = null;
      });
    });
  
    // Search functionality
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase();
      audioBlocks.forEach((block) => {
        const trackName = block.querySelector('span').textContent.toLowerCase();
        block.style.display = trackName.includes(query) ? 'flex' : 'none';
      });
    });
  });
  