import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 152' }],
  reject: [
    {
      code: stripIndent`
        #id {
          alignment-baseline: mathematical;
        }
      `,
      column: 23,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.alignment-baseline.mathematical',
        '"mathematical" value specified as alignment-baseline',
        'Firefox 152',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/alignment-baseline',
      ),
    },
  ],
});
