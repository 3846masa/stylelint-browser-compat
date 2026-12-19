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
          offset-anchor: top;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 16,
      message: messages.rejected(
        'properties.offset-anchor',
        '"offset-anchor" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor',
      ),
    },
    {
      code: stripIndent`
        #id {
          offset-anchor: top;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 21,
      message: messages.rejected(
        'properties.offset-anchor.top',
        '"top" value specified as offset-anchor',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-anchor',
      ),
    },
  ],
});
