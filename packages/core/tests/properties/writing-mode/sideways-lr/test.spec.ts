import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 131' }],
  reject: [
    {
      code: stripIndent`
        #id {
          writing-mode: sideways-lr;
        }
      `,
      column: 17,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.writing-mode.sideways-lr',
        '"sideways-lr" value specified as writing-mode',
        'Chrome 131',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/writing-mode',
      ),
    },
  ],
});
