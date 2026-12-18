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
          scroll-padding-right: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 23,
      message: messages.rejected(
        'properties.scroll-padding-right',
        '"scroll-padding-right" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-right: auto;
        }
      `,
      line: 2,
      column: 25,
      endLine: 2,
      endColumn: 29,
      message: messages.rejected(
        'properties.scroll-padding-right.auto',
        '"auto" value specified as scroll-padding-right',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-right',
      ),
    },
  ],
});
