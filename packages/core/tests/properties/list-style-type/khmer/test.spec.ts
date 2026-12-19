import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 5' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: khmer;
        }
      `,
      column: 20,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.khmer',
        '"khmer" value specified as list-style-type',
        'Chrome 5',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
