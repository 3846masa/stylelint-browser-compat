import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.dominant-baseline'] }, browserslist: 'safari 3.2' }],
  reject: [
    {
      code: stripIndent`
        #id {
          dominant-baseline: alphabetic(1px);
        }
      `,
      column: 22,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.dominant-baseline.alphabetic',
        '"alphabetic()" function specified as dominant-baseline',
        'Safari 3.2',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/dominant-baseline',
      ),
    },
  ],
});
