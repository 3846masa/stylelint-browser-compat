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
          scroll-padding-inline-start: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.scroll-padding-inline-start',
        '"scroll-padding-inline-start" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start',
      ),
    },
    {
      code: stripIndent`
        #id {
          scroll-padding-inline-start: auto;
        }
      `,
      line: 2,
      column: 32,
      endLine: 2,
      endColumn: 36,
      message: messages.rejected(
        'properties.scroll-padding-inline-start.auto',
        '"auto" value specified as scroll-padding-inline-start',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-inline-start',
      ),
    },
  ],
});
