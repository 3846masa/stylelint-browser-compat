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
          place-content: stretch;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.place-content.stretch',
        '"stretch" value specified as place-content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
  ],
});
