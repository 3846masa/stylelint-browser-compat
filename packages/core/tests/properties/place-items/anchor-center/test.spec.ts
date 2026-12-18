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
        features: ['properties.place-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          place-items: anchor-center;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.place-items.anchor-center',
        '"anchor-center" value specified as place-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items',
      ),
    },
  ],
});
