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
        features: ['properties.offset-path'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-path: margin-box;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.offset-path.margin-box',
        '"margin-box" value specified as offset-path',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-path',
      ),
    },
  ],
});
