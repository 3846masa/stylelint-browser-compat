import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 44' }],
  reject: [
    {
      code: stripIndent`
        #id {
          list-style-type: korean-hangul-formal;
        }
      `,
      column: 20,
      endColumn: 40,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.list-style-type.korean-hangul-formal',
        '"korean-hangul-formal" value specified as list-style-type',
        'Chrome 44',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/list-style-type',
      ),
    },
  ],
});
