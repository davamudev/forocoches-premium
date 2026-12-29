import { expect, it } from 'vitest';
import { FC, fixture, loadApp, setupDom } from './helpers';

// The forum's dark mode turns the text of every textarea white, and the panel is always white
it('panel and note fields set their own colors', async () => {
  const group = [{ id: 'g', desc: 'test', color: '#d4edda', items: ['uno'] }];
  const app = await loadApp();
  setupDom(fixture('desktop/v2/showthread.html'), FC + 'showthread.php?t=1', {
    storage: { fc_ignored_users: ['nadie'], fc_hl_user_groups: group, fc_hl_word_groups: group },
  });
  app.resetAdapter();
  app.togglePanel();
  app.injectPostNotes();

  const fields: [string, boolean][] = [];
  const collect = (where: string) => document
    .querySelectorAll<HTMLElement>('#fcp-panel textarea, #fcp-panel select, #fcp-panel input[type="text"], #fc-note-popup textarea')
    .forEach((f) => fields.push([`${where}: ${f.tagName}`, !!f.style.color && !!f.style.background]));
  document.querySelectorAll<HTMLElement>('#fcp-panel > div:first-child > div').forEach((tab) => { tab.click(); collect(tab.textContent!); });
  document.getElementById('fcp-panel')!.remove();
  document.querySelector<HTMLElement>('.fc-note')!.click();
  collect('Nota');

  expect(fields).toHaveLength(9);
  expect(fields.filter(([, ok]) => !ok).map(([f]) => f)).toEqual([]);
});
