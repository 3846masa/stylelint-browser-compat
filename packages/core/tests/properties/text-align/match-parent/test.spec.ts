import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 15' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-align: match-parent;
        }
      `,
      column: 15,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-align.match-parent',
        '"match-parent" value specified as text-align',
        'Chrome 15',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align',
      ),
    },
  ],
});
