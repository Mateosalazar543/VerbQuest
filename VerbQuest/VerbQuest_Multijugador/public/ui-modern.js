'use strict';
(() => {
  const {en, demo} = window.VerbQuestUI;
  const $ = id => document.getElementById(id);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = en[el.dataset.i18n]; });
  const tabs = [$('soloTab'), $('multiTab')];
  function activate(tab, focus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      $(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      activate(tabs[event.key === 'Home' ? 0 : event.key === 'End' ? 1 : 1-i], true);
    });
  });
  function practice(daily = false) {
    activate(tabs[0]);
    if (daily) {
      document.querySelector('#vqGameRail [data-mode="mixed"]').click();
      for (const [id,value] of [['countSelect','10'],['timerSelect','0']]) {
        $(id).value = value;
        $(id).dispatchEvent(new Event('change', {bubbles:true}));
      }
    }
    $('challengeSetup').focus({preventScroll:true});
    $('challengeSetup').scrollIntoView({behavior:reduced()?'auto':'smooth',block:'start'});
  }
  $('heroStart').addEventListener('click', () => practice());
  $('dailyChallenge').addEventListener('click', () => practice(true));
  for (const id of ['maxPlayers','roomMinutes']) {
    const select = $(id);
    const wrapper = select.parentElement;
    const fieldset = document.createElement('fieldset');
    fieldset.className = 'vq-room-group';
    const legend = document.createElement('legend');
    legend.textContent = wrapper.querySelector('label').textContent;
    const choices = document.createElement('div');
    choices.className = 'vq-room-choices';
    for (const option of select.options) {
      const label = document.createElement('label');
      label.className = 'vq-room-choice';
      const radio = document.createElement('input');
      radio.type = 'radio'; radio.name = `ui-${id}`; radio.value = option.value;
      radio.checked = option.selected;
      const text = document.createElement('span'); text.textContent = option.textContent;
      radio.addEventListener('change', () => {
        select.value = radio.value; select.dispatchEvent(new Event('change', {bubbles:true}));
      });
      label.append(radio,text); choices.append(label);
    }
    select.addEventListener('change', () => {
      choices.querySelectorAll('input').forEach(radio => { radio.checked = radio.value === select.value; });
    });
    fieldset.append(legend,choices); wrapper.append(fieldset);
    wrapper.querySelector('label').hidden = true; select.hidden = true;
  }
  let index = 0, solved = false;
  const options = [...$('demoChoices').querySelectorAll('button')];
  function renderDemo() {
    solved = false;
    $('demoWord').textContent = `${demo[index].word}?`;
    $('demoCount').textContent = `${index+1} / ${demo.length}`;
    $('demoProgress').style.width = `${index/demo.length*100}%`;
    $('demoProgressTrack').setAttribute('aria-valuenow',String(index));
    $('demoFeedback').textContent = en.demoPrompt;
    $('demoNext').hidden = true;
    options.forEach((button,i) => {
      button.disabled = false;
      button.classList.remove('vq-phone__choice--correct','vq-demo-wrong');
      button.querySelector('span').textContent = demo[index].options[i];
    });
  }
  options.forEach((button,i) => button.addEventListener('click', () => {
    if (solved) return;
    options.forEach(item => item.classList.remove('vq-demo-wrong'));
    if (i !== demo[index].correct) {
      button.classList.add('vq-demo-wrong'); $('demoFeedback').textContent = en.retry; return;
    }
    solved = true; button.classList.add('vq-phone__choice--correct');
    $('demoFeedback').textContent = en.correct;
    $('demoProgress').style.width = `${(index+1)/demo.length*100}%`;
    $('demoProgressTrack').setAttribute('aria-valuenow',String(index+1));
    options.forEach(item => { item.disabled = true; });
    $('demoNext').textContent = index === demo.length-1 ? en.demoReset : en.demoNext;
    $('demoNext').hidden = false; $('demoNext').focus({preventScroll:true});
  }));
  $('demoNext').addEventListener('click', () => { index = (index+1)%demo.length; renderDemo(); options[0].focus({preventScroll:true}); });
  activate(tabs[0]); renderDemo();
})();

/* ==================================================
   VerbQuest - Multiplayer Challenge Library
   ================================================== */

(() => {
    const rail = document.getElementById('vqRoomRail');
    const mode = document.getElementById('roomMode');

    if (!rail || !mode) return;

    const cards = [
        ...rail.querySelectorAll('[data-room-mode]')
    ];

    const title = document.getElementById(
        'vqRoomSelected'
    );

    const description = document.getElementById(
        'vqRoomDescription'
    );

    function sync() {
        for (const card of cards) {
            const selected =
                card.dataset.roomMode === mode.value;

            const name = card.querySelector(
                '.vq-game-meta strong'
            ).textContent;

            card.classList.toggle(
                'is-selected',
                selected
            );

            card.setAttribute(
                'aria-pressed',
                String(selected)
            );

            card.setAttribute('aria-label', name);

            if (selected) {
                title.textContent = name;

                description.textContent =
                    card.querySelector(
                        '.vq-game-meta small'
                    ).textContent;
            }
        }
    }

    function choose(card, focus = false) {
        mode.value = card.dataset.roomMode;

        mode.dispatchEvent(
            new Event('change', { bubbles: true })
        );

        if (focus) card.focus();
    }

    cards.forEach((card, index) => {
        card.addEventListener(
            'click',
            () => choose(card)
        );

        card.addEventListener('keydown', event => {
            const targets = {
                ArrowLeft: index - 1,
                ArrowRight: index + 1,
                Home: 0,
                End: cards.length - 1
            };

            if (!Object.hasOwn(targets, event.key)) {
                return;
            }

            event.preventDefault();

            const destination = Math.max(
                0,
                Math.min(
                    cards.length - 1,
                    targets[event.key]
                )
            );

            choose(cards[destination], true);
        });
    });

    mode.addEventListener('change', sync);

    sync();
})();

