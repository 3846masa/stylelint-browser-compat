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
        features: ['properties.content'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          content: no-close-quote;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.content.no-close-quote',
        '"no-close-quote" value specified as content',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/content',
      ),
    },
  ],
});
