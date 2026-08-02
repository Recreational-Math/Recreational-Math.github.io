/*! AnyTwo deal widget — adapted from terrygillespie.com/nothing
    Copyright © 2026 Terrence Gillespie. All rights reserved. */
(function () {
  const SUITS = ['hearts', 'diamonds', 'clubs', 'spades']
  const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2']
  const GLYPH = { hearts: '♥', diamonds: '♦', clubs: '♣', spades: '♠' }
  // Four-colour deck: every suit its own colour, so a hand reads at a glance.
  const COLOUR = {
    hearts: 'rgb(255, 77, 102)',
    diamonds: 'rgb(77, 179, 255)',
    clubs: 'rgb(77, 255, 128)',
    spades: 'rgb(217, 217, 230)',
  }
  const CARD_BG = 'rgb(38, 38, 51)'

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

  function paint(el, card, side) {
    const colour = COLOUR[card.suit]
    el.style.background = CARD_BG
    el.style.transform = `rotate(${tilt(side)}deg)`
    el.innerHTML =
      `<span class="anytwo-rank" style="color:${colour}">${card.rank}</span>` +
      `<span class="anytwo-suit" style="color:${colour}">${GLYPH[card.suit]}</span>`
  }

  window.mountAnyTwo = function (containerId, options) {
    const host = document.getElementById(containerId)
    if (!host) return
    const onDeal = (options || {}).onDeal

    host.innerHTML =
      '<div class="anytwo-widget">' +
        '<div class="anytwo-hand">' +
          '<div class="anytwo-card"></div><div class="anytwo-card"></div>' +
        '</div>' +
      '</div>' +
      '<button class="anytwo-deal" type="button">Deal</button>'

    const [c1, c2] = host.querySelectorAll('.anytwo-card')
    const button = host.querySelector('.anytwo-deal')

    function deal() {
      const [a, b] = dealTwo()
      for (const el of [c1, c2]) {
        el.style.opacity = '0'
        el.style.transform = 'rotate(0deg) scale(0.8)'
      }
      setTimeout(function () {
        paint(c1, a, 'left')
        paint(c2, b, 'right')
        c1.style.opacity = '1'
        c2.style.opacity = '1'
      }, 120)
      if (onDeal) onDeal(a, b)
    }

    button.addEventListener('click', function (e) { e.stopPropagation(); deal() })
    deal()
  }
})()
