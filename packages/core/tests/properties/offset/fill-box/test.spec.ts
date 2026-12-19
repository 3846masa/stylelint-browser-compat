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
        features: ['properties.offset'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          offset: fill-box;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.offset.fill-box',
        '"fill-box" value specified as offset',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset',
      ),
    },
  ],
});
