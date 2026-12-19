import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.ruby-align'] }, browserslist: 'chrome 127' }],
  reject: [
    {
      code: stripIndent`
        #id {
          ruby-align: space-between(1px);
        }
      `,
      column: 15,
      endColumn: 33,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.ruby-align.space-between',
        '"space-between()" function specified as ruby-align',
        'Chrome 127',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/ruby-align',
      ),
    },
  ],
});
