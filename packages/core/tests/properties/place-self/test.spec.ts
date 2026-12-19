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
          place-self: auto center;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 13,
      message: messages.rejected(
        'properties.place-self',
        '"place-self" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
      ),
    },
    {
      code: stripIndent`
        #id {
          place-self: auto center;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.place-self.auto',
        '"auto" value specified as place-self',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
      ),
    },
    {
      code: stripIndent`
        #id {
          place-self: auto center;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.place-self.center',
        '"center" value specified as place-self',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-self',
      ),
    },
  ],
});
