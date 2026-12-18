/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 100',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          block-size: fit-content(50px);
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.block-size.fit-content_function',
        '"fit-content()" function specified as block-size',
        'Firefox 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
  ],
});
