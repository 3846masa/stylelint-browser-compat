import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 78' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: string;
        }
      `,
      column: 20,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.string',
        '"string" value specified as list-style-type',
        'Chrome 78',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
