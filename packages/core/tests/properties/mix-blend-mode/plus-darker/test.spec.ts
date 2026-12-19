import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          mix-blend-mode: plus-darker;
        }
      `,
      column: 19,
      endColumn: 30,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.mix-blend-mode.plus-darker',
        '"plus-darker" value specified as mix-blend-mode',
        'Safari 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode',
      ),
    },
  ],
});
