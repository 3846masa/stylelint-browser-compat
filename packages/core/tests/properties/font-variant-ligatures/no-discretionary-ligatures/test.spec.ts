import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-ligatures'] }, browserslist: 'chrome 30' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-ligatures: no-discretionary-ligatures(1px);
        }
      `,
      column: 27,
      endColumn: 58,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-ligatures.no-discretionary-ligatures',
        '"no-discretionary-ligatures()" function specified as font-variant-ligatures',
        'Chrome 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures',
      ),
    },
  ],
});
