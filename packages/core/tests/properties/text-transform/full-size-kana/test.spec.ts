import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 63' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-transform: full-size-kana;
        }
      `,
      column: 19,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-transform.full-size-kana',
        '"full-size-kana" value specified as text-transform',
        'Firefox 63',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
