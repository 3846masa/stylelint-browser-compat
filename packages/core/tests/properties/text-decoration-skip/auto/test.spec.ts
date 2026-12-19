import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-decoration-skip'] }, browserslist: 'safari 6.1' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-decoration-skip: auto(1px);
        }
      `,
      column: 25,
      endColumn: 34,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-decoration-skip.auto',
        '"auto()" function specified as text-decoration-skip',
        'Safari 6.1',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-decoration-skip',
      ),
    },
  ],
});
