import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 18' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-transform: full-width;
        }
      `,
      column: 19,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-transform.full-width',
        '"full-width" value specified as text-transform',
        'Firefox 18',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-transform',
      ),
    },
  ],
});
