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
          scroll-snap-type: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 19,
      message: messages.rejected(
        'properties.scroll-snap-type',
        '"scroll-snap-type" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-snap-type: none;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.scroll-snap-type.none',
        '"none" value specified as scroll-snap-type',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-snap-type',
      ),
    },
  ],
});
