/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 87',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          caption-side: bottom-outside;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.caption-side.bottom-outside',
        '"bottom-outside" value specified as caption-side',
        'Firefox 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/caption-side',
      ),
    },
  ],
});
