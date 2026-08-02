/*! AnyTwo deal widget — adapted from terrygillespie.com/nothing
    Copyright © 2026 Terrence Gillespie. All rights reserved.
    Theme values mirror DeckTheme.swift in the app. */
(function () {
  const SUITS = ['hearts', 'diamonds', 'clubs', 'spades']
  const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2']
  const GLYPH = { hearts: '♥', diamonds: '♦', clubs: '♣', spades: '♠' }

  // Straight from DeckTheme.swift — suitColor, cardBackground, widgetBackground.
  const THEMES = {
    classic: {
      name: 'Classic',
      suits: { hearts: '#ff0000', diamonds: '#ff0000', clubs: '#000000', spades: '#000000' },
      card: '#ffffff',
      widget: 'rgb(28, 28, 31)',
    },
    fourColor: {
      name: 'Four-Color',
      suits: { hearts: '#ff0000', diamonds: '#0000ff', clubs: '#008000', spades: '#000000' },
      card: '#ffffff',
      widget: 'rgb(28, 28, 31)',
    },
    midnight: {
      name: 'Midnight',
      suits: { hearts: 'rgb(255,77,102)', diamonds: 'rgb(77,179,255)', clubs: 'rgb(77,255,128)', spades: 'rgb(217,217,230)' },
      card: 'rgb(38,38,51)',
      widget: 'rgb(13,13,31)',
    },
    feltGreen: {
      name: 'Felt Green',
      suits: { hearts: '#ffffff', diamonds: '#ffffff', clubs: 'rgb(242,242,230)', spades: 'rgb(242,242,230)' },
      card: 'rgb(26,89,38)',
      widget: 'rgb(0,64,26)',
    },
  }

  function tilt(side) {
    const deg = Math.random() * 4 + 1
    return side === 'left' ? -deg : deg
  }

  function dealTwo() {
    const deck = []
    for (const suit of SUITS) for (const rank of RANKS) deck.push({ rank, suit })
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }
    return [deck[0], deck[1]]
  }

  window.ANYTWO_THEMES = THEMES

  window.mountAnyTwo = function (containerId, options) {
    const host = document.getElementById(containerId)
    if (!host) return
    const opts = options || {}
    let theme = THEMES[opts.theme || 'midnight']
    let current = null

    host.innerHTML =
      '<div class="anytwo-widget">' +
        '<div class="anytwo-hand">' +
          '<div class="anytwo-card"></div><div class="anytwo-card"></div>' +
        '</div>' +
      '</div>' +
      '<button class="anytwo-deal" type="button">Deal</button>'

    const widget = host.querySelector('.anytwo-widget')
    const [c1, c2] = host.querySelectorAll('.anytwo-card')
    const button = host.querySelector('.anytwo-deal')

    function paint(el, card, side, animate) {
      el.style.background = theme.card
      el.style.transform = `rotate(${animate ? tilt(side) : 0}deg)`
      const colour = theme.suits[card.suit]
      el.innerHTML =
        `<span class="anytwo-rank" style="color:${colour}">${card.rank}</span>` +
        `<span class="anytwo-suit" style="color:${colour}">${GLYPH[card.suit]}</span>`
    }

    function render(animate) {
      widget.style.background = theme.widget
      paint(c1, current[0], 'left', animate)
      paint(c2, current[1], 'right', animate)
    }

    function deal() {
      current = dealTwo()
      for (const el of [c1, c2]) {
        el.style.opacity = '0'
        el.style.transform = 'rotate(0deg) scale(0.8)'
      }
      setTimeout(function () {
        render(true)
        c1.style.opacity = '1'
        c2.style.opacity = '1'
      }, 120)
      if (opts.onDeal) opts.onDeal(current[0], current[1])
    }

    button.addEventListener('click', function (e) { e.stopPropagation(); deal() })
    deal()

    // Re-theming keeps the hand on the table — you're changing the deck, not
    // dealing a new one.
    return {
      setTheme: function (key) {
        if (!THEMES[key]) return
        theme = THEMES[key]
        if (current) render(true)
      },
    }
  }
})()
