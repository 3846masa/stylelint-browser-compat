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
          place-content: space-evenly;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.place-content.space-evenly',
        '"space-evenly" value specified as place-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
  ],
});
