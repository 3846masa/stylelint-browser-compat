/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          place-items: center;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.place-items',
        '"place-items" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items',
      ),
    },
    {
      code: stripIndent`
        #id {
          place-items: center;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.place-items.center',
        '"center" value specified as place-items',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-items',
      ),
    },
  ],
});
