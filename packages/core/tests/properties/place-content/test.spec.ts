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
          place-content: center start;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.place-content',
        '"place-content" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
    {
      code: stripIndent`
        #id {
          place-content: center start;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.place-content.center',
        '"center" value specified as place-content',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
    {
      code: stripIndent`
        #id {
          place-content: center start;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.place-content.start',
        '"start" value specified as place-content',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/place-content',
      ),
    },
  ],
});
