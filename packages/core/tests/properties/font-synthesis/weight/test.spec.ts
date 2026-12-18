import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 10' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-synthesis: weight;
        }
      `,
      column: 19,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-synthesis.weight',
        '"weight" value specified as font-synthesis',
        'Safari 10',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-synthesis',
      ),
    },
  ],
});
