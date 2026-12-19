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
        features: ['properties.quotes'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          quotes: match-parent;
        }
      `,
      line: 2,
      column: 11,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.quotes.match-parent',
        '"match-parent" value specified as quotes',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/quotes',
      ),
    },
  ],
});
