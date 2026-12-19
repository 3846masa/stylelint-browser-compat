import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 147' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-skip-ink: all;
        }
      `,
      column: 29,
      endColumn: 32,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-skip-ink.all',
        '"all" value specified as text-decoration-skip-ink',
        'Chrome 147',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip-ink',
      ),
    },
  ],
});
