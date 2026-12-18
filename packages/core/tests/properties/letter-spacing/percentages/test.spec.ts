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
        features: ['properties.letter-spacing'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          letter-spacing: percentages;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.letter-spacing.percentages',
        '"percentages" value specified as letter-spacing',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/letter-spacing',
      ),
    },
  ],
});
