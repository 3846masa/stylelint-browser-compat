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
        features: ['properties.transform-style'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          transform-style: preserve-3d;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.transform-style.preserve-3d',
        '"preserve-3d" value specified as transform-style',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/transform-style',
      ),
    },
  ],
});
