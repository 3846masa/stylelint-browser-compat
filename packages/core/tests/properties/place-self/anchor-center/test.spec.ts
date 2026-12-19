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
        features: ['properties.place-self'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          place-self: anchor-center;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.place-self.anchor-center',
        '"anchor-center" value specified as place-self',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
      ),
    },
  ],
});
