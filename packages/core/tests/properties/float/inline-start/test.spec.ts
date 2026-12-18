import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 117' }],
  reject: [
    {
      code: stripIndent`
        #id {
          float: inline-start;
        }
      `,
      column: 10,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.float.inline-start',
        '"inline-start" value specified as float',
        'Chrome 117',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/float',
      ),
    },
  ],
});
