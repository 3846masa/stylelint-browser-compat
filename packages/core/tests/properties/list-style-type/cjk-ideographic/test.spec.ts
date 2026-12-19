import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: cjk-ideographic;
        }
      `,
      column: 20,
      endColumn: 35,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.cjk-ideographic',
        '"cjk-ideographic" value specified as list-style-type',
        'Safari 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
