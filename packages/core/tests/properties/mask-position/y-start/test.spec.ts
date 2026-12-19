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
        features: ['properties.mask-position'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mask-position: y-start;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.mask-position.y-start',
        '"y-start" value specified as mask-position',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mask-position',
      ),
    },
  ],
});
