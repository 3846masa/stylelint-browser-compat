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
        features: ['properties.border-radius'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border-radius: 10px / 20px;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.border-radius.elliptical_borders',
        'Elliptical borders by border-radius',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border-radius',
      ),
    },
  ],
});
