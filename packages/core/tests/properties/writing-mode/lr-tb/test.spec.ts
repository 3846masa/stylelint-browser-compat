import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 42' }],
  reject: [
    {
      code: stripIndent`
        #id {
          writing-mode: lr-tb;
        }
      `,
      column: 17,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.writing-mode.lr-tb',
        '"lr-tb" value specified as writing-mode',
        'Firefox 42',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode',
      ),
    },
  ],
});
