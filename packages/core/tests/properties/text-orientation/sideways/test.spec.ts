import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 43' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-orientation: sideways;
        }
      `,
      column: 21,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-orientation.sideways',
        '"sideways" value specified as text-orientation',
        'Firefox 43',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-orientation',
      ),
    },
  ],
});
