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
          scroll-padding-bottom: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.scroll-padding-bottom',
        '"scroll-padding-bottom" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-bottom',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-bottom: auto;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.scroll-padding-bottom.auto',
        '"auto" value specified as scroll-padding-bottom',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-bottom',
      ),
    },
  ],
});
