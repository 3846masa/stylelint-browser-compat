import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.alignment-baseline'] }, browserslist: 'firefox 148' }],
  reject: [
    {
      code: stripIndent`
        #id {
          alignment-baseline: middle(1px);
        }
      `,
      column: 23,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.alignment-baseline.middle',
        '"middle()" function specified as alignment-baseline',
        'Firefox 148',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/alignment-baseline',
      ),
    },
  ],
});
