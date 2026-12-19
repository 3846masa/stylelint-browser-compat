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
          scroll-padding-block-end: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 27,
      message: messages.rejected(
        'properties.scroll-padding-block-end',
        '"scroll-padding-block-end" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-end',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-block-end: auto;
        }
      `,
      line: 2,
      column: 29,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.scroll-padding-block-end.auto',
        '"auto" value specified as scroll-padding-block-end',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-block-end',
      ),
    },
  ],
});
