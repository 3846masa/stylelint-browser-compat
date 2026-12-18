/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'firefox 54',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          clear: inline-start;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 22,
      message: messages.rejected(
        'properties.clear.inline-start',
        '"inline-start" value specified as clear',
        'Firefox 54',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clear',
      ),
    },
  ],
});
