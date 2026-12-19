import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 17.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          offset-position: normal;
        }
      `,
      column: 20,
      endColumn: 26,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.offset-position.normal',
        '"normal" value specified as offset-position',
        'Safari 17.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/offset-position',
      ),
    },
  ],
});
