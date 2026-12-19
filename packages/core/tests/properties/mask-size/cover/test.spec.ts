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
        features: ['properties.mask-size'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-size: cover;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.mask-size.cover',
        '"cover" value specified as mask-size',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-size',
      ),
    },
  ],
});
