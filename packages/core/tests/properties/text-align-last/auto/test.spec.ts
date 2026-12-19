import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-align-last'] }, browserslist: 'chrome 46' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-align-last: auto(1px);
        }
      `,
      column: 20,
      endColumn: 29,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-align-last.auto',
        '"auto()" function specified as text-align-last',
        'Chrome 46',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-align-last',
      ),
    },
  ],
});
