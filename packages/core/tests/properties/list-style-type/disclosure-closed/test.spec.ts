import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 88' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: disclosure-closed;
        }
      `,
      column: 20,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.disclosure-closed',
        '"disclosure-closed" value specified as list-style-type',
        'Chrome 88',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
