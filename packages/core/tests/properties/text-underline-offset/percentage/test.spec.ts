import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 73' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-underline-offset: percentage;
        }
      `,
      column: 26,
      endColumn: 36,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-underline-offset.percentage',
        '"percentage" value specified as text-underline-offset',
        'Firefox 73',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-underline-offset',
      ),
    },
  ],
});
