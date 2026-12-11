# SpeedTypo

SpeedTypo is a typing speed test. You get 20 seconds to type as many words as you can, and your best games are kept on a top-10 score board.

## Live demo

[fiftekhar3163.github.io/sped-typo](https://fiftekhar3163.github.io/sped-typo/)

## Features

- **Play:** press **Start** and a random word appears. Type it and the next one comes up.
- **Automatic submit:** there's no Enter to press. A correct word is counted as soon as it's typed.
- **Typo warning:** the input box turns red when what you've typed no longer matches the word.
- **Restart:** press **Restart** mid-game to start over (that game isn't saved).
- **Results:** at the end you see your hits, words per minute and accuracy.
- **Top 10 scores:** your best games are saved in the browser, with a button to clear them.
- **Sound:** background music, a click on start and a ping for each correct word.

## How it's scored

- **Hits:** words typed correctly in 20 seconds.
- **Words per minute:** hits multiplied by 3.
- **Accuracy:** the share of your keystrokes that kept the input matching the word.

## Run it locally

No build step is needed. Clone the repo and open `index.html` in a browser, or serve the folder:

```bash
git clone https://github.com/fiftekhar3163/sped-typo.git
cd sped-typo
npx http-server .
```

## Built with

HTML, CSS and plain JavaScript (an ES module with a `Score` class), saved scores in `localStorage`.
