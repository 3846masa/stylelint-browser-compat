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
        features: ['properties.place-content'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          place-content: space-between;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.place-content.space-between',
        '"space-between" value specified as place-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
  ],
});
