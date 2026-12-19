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
          text-align-last: auto;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.partiallySupported(
        'properties.text-align-last',
        '"text-align-last" property',
        'IE 6',
        'IE only supports <code>text-align-last</code> when <code>text-align</code> is set to <code>justify</code>. The <code>start</code> and <code>end</code> values are not supported.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align-last',
      ),
    },
  ],
});
