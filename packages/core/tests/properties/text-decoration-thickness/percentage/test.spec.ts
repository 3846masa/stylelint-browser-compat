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
          text-decoration-thickness: percentage;
        }
      `,
      column: 30,
      endColumn: 40,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-thickness.percentage',
        '"percentage" value specified as text-decoration-thickness',
        'Firefox 73',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-thickness',
      ),
    },
  ],
});
