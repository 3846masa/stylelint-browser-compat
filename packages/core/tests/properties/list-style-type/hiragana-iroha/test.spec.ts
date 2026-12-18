import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'opera 12.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: hiragana-iroha(1px);
        }
      `,
      column: 20,
      endColumn: 39,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.hiragana-iroha',
        '"hiragana-iroha()" function specified as list-style-type',
        'Opera 12.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
