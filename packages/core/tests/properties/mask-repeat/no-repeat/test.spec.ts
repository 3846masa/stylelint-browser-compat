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
        features: ['properties.mask-repeat'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-repeat: no-repeat;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.mask-repeat.no-repeat',
        '"no-repeat" value specified as mask-repeat',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-repeat',
      ),
    },
  ],
});
