import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'safari 18.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-position: inter-character(1px);
        }
      `,
      column: 18,
      endColumn: 38,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.ruby-position.inter-character',
        '"inter-character()" function specified as ruby-position',
        'Safari 18.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-position',
      ),
    },
  ],
});
