import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 64' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: contents;
        }
      `,
      column: 12,
      endColumn: 20,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.contents',
        '"contents" value specified as display',
        'Chrome 64',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
