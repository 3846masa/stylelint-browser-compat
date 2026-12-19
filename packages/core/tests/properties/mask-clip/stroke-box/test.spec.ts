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
        features: ['properties.mask-clip'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-clip: stroke-box;
        }
      `,
      line: 2,
      column: 14,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.mask-clip.stroke-box',
        '"stroke-box" value specified as mask-clip',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-clip',
      ),
    },
  ],
});
