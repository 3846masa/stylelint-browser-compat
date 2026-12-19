import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 61' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-weight: number;
        }
      `,
      column: 16,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-weight.number',
        '"number" value specified as font-weight',
        'Chrome 61',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-weight',
      ),
    },
  ],
});
