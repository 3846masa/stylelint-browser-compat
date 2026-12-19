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
        features: ['properties.text-decoration'],
      },
      browserslist: 'safari 9',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration: double;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.text-decoration.double',
        '"double" value specified as text-decoration',
        'Safari 9',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration',
      ),
    },
  ],
});
