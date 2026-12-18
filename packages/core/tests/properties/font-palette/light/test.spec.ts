import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-palette'] }, browserslist: 'chrome 100' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-palette: light(1px);
        }
      `,
      column: 17,
      endColumn: 27,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-palette.light',
        '"light()" function specified as font-palette',
        'Chrome 100',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-palette',
      ),
    },
  ],
});
