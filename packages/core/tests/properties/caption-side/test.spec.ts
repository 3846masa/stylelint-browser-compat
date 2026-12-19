/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'ie 7' }],
  reject: [
    {
      code: stripIndent`
        #id {
          caption-side: top;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 15,
      message: messages.rejected(
        'properties.caption-side',
        '"caption-side" property',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side',
      ),
    },
    {
      code: stripIndent`
        #id {
          caption-side: top;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.caption-side.top',
        '"top" value specified as caption-side',
        'IE 7',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side',
      ),
    },
  ],
});
