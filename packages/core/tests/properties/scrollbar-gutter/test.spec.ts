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
          scrollbar-gutter: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.scrollbar-gutter',
        '"scrollbar-gutter" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter',
      ),
    },
    {
      code: stripIndent`
        #id {
          scrollbar-gutter: auto;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.scrollbar-gutter.auto',
        '"auto" value specified as scrollbar-gutter',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-gutter',
      ),
    },
  ],
});
