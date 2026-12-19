/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.alignment-baseline'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          alignment-baseline: text-top;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.alignment-baseline.text-top',
        '"text-top" value specified as alignment-baseline',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/alignment-baseline',
      ),
    },
  ],
});
