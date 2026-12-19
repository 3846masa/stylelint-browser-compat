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
        features: ['properties.offset-anchor'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-anchor: x-start;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.offset-anchor.x-start',
        '"x-start" value specified as offset-anchor',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor',
      ),
    },
  ],
});
