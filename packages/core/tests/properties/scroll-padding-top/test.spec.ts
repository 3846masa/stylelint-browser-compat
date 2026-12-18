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
          scroll-padding-top: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.scroll-padding-top',
        '"scroll-padding-top" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-top',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-top: auto;
        }
      `,
      line: 2,
      column: 23,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.scroll-padding-top.auto',
        '"auto" value specified as scroll-padding-top',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-top',
      ),
    },
  ],
});
