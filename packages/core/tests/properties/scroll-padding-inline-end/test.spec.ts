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
          scroll-padding-inline-end: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.scroll-padding-inline-end',
        '"scroll-padding-inline-end" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-inline-end: auto;
        }
      `,
      line: 2,
      column: 30,
      endLine: 2,
      endColumn: 34,
      message: messages.rejected(
        'properties.scroll-padding-inline-end.auto',
        '"auto" value specified as scroll-padding-inline-end',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-end',
      ),
    },
  ],
});
