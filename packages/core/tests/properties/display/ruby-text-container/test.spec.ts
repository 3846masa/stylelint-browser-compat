import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 37' }],
  reject: [
    {
      code: stripIndent`
        #id {
          display: ruby-text-container;
        }
      `,
      column: 12,
      endColumn: 31,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.display.ruby-text-container',
        '"ruby-text-container" value specified as display',
        'Firefox 37',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/display',
      ),
    },
  ],
});
