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
        features: ['properties.mask'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask: fill-box;
        }
      `,
      line: 2,
      column: 9,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.mask.fill-box',
        '"fill-box" value specified as mask',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask',
      ),
    },
  ],
});
