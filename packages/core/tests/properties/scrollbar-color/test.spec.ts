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
          scrollbar-color: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.scrollbar-color',
        '"scrollbar-color" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color',
      ),
    },
    {
      code: stripIndent`
        #id {
          scrollbar-color: auto;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.scrollbar-color.auto',
        '"auto" value specified as scrollbar-color',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scrollbar-color',
      ),
    },
  ],
});
