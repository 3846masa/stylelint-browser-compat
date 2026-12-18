import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 87' }],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-position: alternate;
        }
      `,
      column: 18,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.ruby-position.alternate',
        '"alternate" value specified as ruby-position',
        'Firefox 87',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position',
      ),
    },
  ],
});
