/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'safari 17',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          scrollbar-width: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.scrollbar-width',
        '"scrollbar-width" property',
        'Safari 17.0',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width',
      ),
    },
    {
      code: stripIndent`
        #id {
          scrollbar-width: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.scrollbar-width.auto',
        '"auto" value specified as scrollbar-width',
        'Safari 17.0',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-width',
      ),
    },
  ],
});
