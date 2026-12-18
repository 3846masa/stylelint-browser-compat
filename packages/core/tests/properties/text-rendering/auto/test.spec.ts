import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.text-rendering'] }, browserslist: 'safari 4' }],
  reject: [
    {
      code: stripIndent`
        #id {
          text-rendering: auto(1px);
        }
      `,
      column: 19,
      endColumn: 28,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.text-rendering.auto',
        '"auto()" function specified as text-rendering',
        'Safari 4',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-rendering',
      ),
    },
  ],
});
