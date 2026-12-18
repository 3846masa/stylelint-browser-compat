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
          scroll-padding: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 17,
      message: messages.rejected(
        'properties.scroll-padding',
        '"scroll-padding" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding: auto;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.scroll-padding.auto',
        '"auto" value specified as scroll-padding',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding',
      ),
    },
  ],
});
