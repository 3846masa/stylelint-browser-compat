import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 99' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mix-blend-mode: plus-lighter;
        }
      `,
      column: 19,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mix-blend-mode.plus-lighter',
        '"plus-lighter" value specified as mix-blend-mode',
        'Chrome 99',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode',
      ),
    },
  ],
});
