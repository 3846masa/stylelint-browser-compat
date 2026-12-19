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
        features: ['properties.border'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          border: dashed;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.border.dashed',
        '"dashed" value specified as border',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/border',
      ),
    },
  ],
});
